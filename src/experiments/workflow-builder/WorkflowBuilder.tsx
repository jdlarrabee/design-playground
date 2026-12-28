import { ReactFlowProvider, useEdgesState, useNodesState } from '@xyflow/react'
import { Canvas } from './Canvas'
import { DetailPanel } from './DetailPanel'
import type { BranchEdge } from './edges'
import { edges as initialEdges, nodes as initialNodes, reconnect } from './flow'
import type { StepNode } from './nodes'
import { Palette } from './Palette'
import { TopBar } from './TopBar'

export function WorkflowBuilder() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const selected = nodes.find((node): node is StepNode => node.type === 'step' && !!node.selected)

  return (
    <div className="flex h-svh min-w-[1100px] flex-col">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <Palette />
        <ReactFlowProvider>
          <Canvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            // Only one node can be selected, so only one is deleted at a time.
            onDelete={({ nodes: [node], edges: removed }) => {
              if (node) setEdges((current) => reconnect(node.id, removed as BranchEdge[], current))
            }}
          />
        </ReactFlowProvider>
        <DetailPanel node={selected} />
      </div>
    </div>
  )
}
