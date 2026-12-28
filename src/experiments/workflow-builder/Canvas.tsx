import {
  ReactFlow,
  useReactFlow,
  type Node,
  type OnDelete,
  type OnEdgesChange,
  type OnNodesChange,
} from '@xyflow/react'
import {
  Copy,
  CopyCheck,
  CopyPlus,
  Maximize,
  Redo2,
  Undo2,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { edgeTypes, type BranchEdge } from './edges'
import { GRID } from './flow'
import { nodeTypes } from './nodes'

// The top padding keeps nodes clear of the toolbar.
const FIT = { padding: { top: '64px', bottom: '24px', x: '24px' }, maxZoom: 1 } as const

type Tool = [LucideIcon, string, (() => void)?]

// Tools without an action are placeholders for now.
const editTools: Tool[] = [
  [Undo2, 'Undo'],
  [Redo2, 'Redo'],
  [Copy, 'Copy'],
  [CopyPlus, 'Duplicate'],
  [CopyCheck, 'Paste'],
]

function Toolbar({ tools, className }: { tools: Tool[]; className: string }) {
  return (
    <div className={`absolute top-4 z-10 flex gap-1 ${className}`}>
      {tools.map(([Icon, label, onClick]) => (
        <Button key={label} variant="ghost" size="icon" aria-label={label} onClick={onClick}>
          <Icon className="size-[18px]" />
        </Button>
      ))}
    </div>
  )
}

type CanvasProps = {
  nodes: Node[]
  edges: BranchEdge[]
  onNodesChange: OnNodesChange
  onEdgesChange: OnEdgesChange<BranchEdge>
  onDelete: OnDelete
}

export function Canvas(props: CanvasProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow()
  const viewTools: Tool[] = [
    [ZoomIn, 'Zoom in', () => zoomIn({ duration: 200 })],
    [ZoomOut, 'Zoom out', () => zoomOut({ duration: 200 })],
    [Maximize, 'Fit view', () => fitView({ ...FIT, duration: 200 })],
  ]

  return (
    <main className="relative min-w-0 flex-1 bg-(--wf-canvas)">
      <Toolbar tools={editTools} className="left-5" />
      <Toolbar tools={viewTools} className="right-5" />
      <ReactFlow
        {...props}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        snapToGrid
        snapGrid={[GRID, GRID]}
        nodesConnectable={false}
        deleteKeyCode={['Backspace', 'Delete']}
        // One node at a time: no box selection or multi-select.
        selectionKeyCode={null}
        multiSelectionKeyCode={null}
        minZoom={0.25}
        fitView
        fitViewOptions={FIT}
      />
    </main>
  )
}
