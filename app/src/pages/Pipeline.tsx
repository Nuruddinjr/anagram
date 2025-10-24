import { DndContext, type DragEndEvent, useDroppable } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useMemo } from 'react'
import { useAtsStore } from '../store/ats'
import type { Stage } from '../types'

const STAGES: Stage[] = ['Applied', 'Screening', 'Interview', 'Offer']

function StageColumn({ stage, children, count }: { stage: Stage; children: React.ReactNode; count: number }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage })
  return (
    <div className="card">
      <div className="card-body space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-medium">{stage}</div>
          <div className="text-xs text-gray-500">{count} candidates</div>
        </div>
        <div
          ref={setNodeRef}
          className={
            'space-y-2 min-h-[80px] p-1 rounded-md ' + (isOver ? 'ring-2 ring-primary/40 bg-primary/5' : '')
          }
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function ApplicationCard({ id, name, role }: { id: string; name: string; role: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="border border-gray-200 rounded-md p-3 bg-white shadow-sm cursor-grab active:cursor-grabbing">
      <div className="text-sm font-medium">{name}</div>
      <div className="text-xs text-gray-500">{role}</div>
    </div>
  )
}

export default function Pipeline() {
  const applications = useAtsStore((s) => s.applications)
  const candidates = useAtsStore((s) => s.candidates)
  const move = useAtsStore((s) => s.moveApplicationStage)

  const grouped = useMemo(() => {
    const map = new Map<Stage, string[]>()
    for (const stage of STAGES) map.set(stage, [])
    for (const a of applications) {
      if (!map.has(a.stage)) map.set(a.stage as Stage, [])
      map.get(a.stage as Stage)!.push(a.id)
    }
    return map
  }, [applications])

  const getCandidateName = (appId: string) => {
    const app = applications.find((a) => a.id === appId)
    const cand = candidates.find((c) => c.id === app?.candidateId)
    return cand?.name ?? 'Unknown Candidate'
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return
    const appId = String(active.id)
    let targetStage: Stage | undefined

    // If dropped over a column droppable
    if (STAGES.includes(over.id as Stage)) {
      targetStage = over.id as Stage
    } else {
      // Dropped over another application card — infer its stage
      const overApp = applications.find((a) => a.id === String(over.id))
      if (overApp) targetStage = overApp.stage as Stage
    }
    if (targetStage) {
      move(appId, targetStage)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Pipeline</h2>

      <DndContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STAGES.map((stage) => (
            <SortableContext key={stage} items={grouped.get(stage) ?? []} strategy={rectSortingStrategy}>
              <StageColumn stage={stage} count={grouped.get(stage)?.length ?? 0}>
                {(grouped.get(stage) ?? []).map((appId) => (
                  <ApplicationCard key={appId} id={appId} name={getCandidateName(appId)} role={''} />
                ))}
              </StageColumn>
            </SortableContext>
          ))}
        </div>
      </DndContext>
    </div>
  )
}
