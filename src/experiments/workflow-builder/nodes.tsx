import { Handle, Position, type Node, type NodeProps, type NodeTypes } from '@xyflow/react'
import { EllipsisVertical } from 'lucide-react'
import { kinds } from './kinds'

export type StepNode = Node<
  { kind: keyof typeof kinds; title: string; subtitle?: string },
  'step'
>

// `gap` leaves space between the end of a line and the node, as in the design.
function Handles({ gap = 0 }: { gap?: number }) {
  return (
    <>
      <Handle type="target" position={Position.Top} className="wf-handle" style={{ top: -gap }} />
      <Handle
        type="source"
        position={Position.Bottom}
        className="wf-handle"
        style={{ bottom: -gap }}
      />
    </>
  )
}

function Step({ data, selected }: NodeProps<StepNode>) {
  const [Icon, color] = kinds[data.kind]

  return (
    <div className="flex w-40 flex-col items-center gap-2 text-center">
      <Handles gap={8} />
      <div className="relative">
        <div className={`flex size-12 items-center justify-center rounded-2xl text-white ${color} ${selected ? 'outline-2 outline-offset-2 outline-(--wf-blue) outline-solid' : ''}`}>
          <Icon className="size-5" />
        </div>
        {selected && (
          <EllipsisVertical className="absolute top-4 -right-5 size-4 text-muted-foreground" />
        )}
      </div>
      <div className={selected ? 'rounded-lg bg-(--wf-selected) px-2 py-2' : undefined}>
        <div className="text-xs leading-4 font-semibold">{data.title}</div>
        {data.subtitle && (
          <div className="font-mono text-xs leading-4 whitespace-nowrap text-muted-foreground">
            {data.subtitle}
          </div>
        )}
      </div>
    </div>
  )
}

// A static dashed container; React Flow sizes it from the node's width and height.
function Group() {
  return (
    <div className="size-full rounded-2xl border-[1.5px] border-dashed border-(--wf-dash)">
      <Handles />
    </div>
  )
}

export const nodeTypes: NodeTypes = { step: Step, box: Group }
