import type { Node } from '@xyflow/react'
import type { BranchEdge } from './edges'
import type { StepNode } from './nodes'

export const GRID = 16

// Positions and sizes are multiples of GRID. Children are relative to their box.
function step(
  id: string,
  x: number,
  y: number,
  data: StepNode['data'],
  parentId?: string,
): StepNode {
  return {
    id,
    type: 'step',
    position: { x, y },
    data,
    parentId,
    extent: parentId ? 'parent' : undefined,
  }
}

function box(
  id: string,
  x: number,
  y: number,
  width: number,
  height: number,
  parentId?: string,
): Node {
  return {
    id,
    type: 'box',
    position: { x, y },
    width,
    height,
    data: {},
    parentId,
    draggable: false,
    selectable: false,
    deletable: false,
    focusable: false,
  }
}

// A box has to come before its children in this list.
export const nodes: Node[] = [
  step('start', -80, 0, { kind: 'start', title: 'Start' }),
  {
    ...step('open', -80, 128, {
      kind: 'open',
      title: 'Open',
      subtitle: 'Excel Test 1.xslx',
    }),
    selected: true,
  },
  step('if', -224, 320, { kind: 'if', title: 'If', subtitle: 'if Variable A = 0' }),
  step('else', 64, 320, { kind: 'else', title: 'Else', subtitle: 'else if 1 ≤ 10' }),

  box('if-box', -256, 448, 224, 288),
  step('loop', 32, 32, { kind: 'loop', title: 'Loop', subtitle: '2 times' }, 'if-box'),
  box('loop-box', 16, 144, 192, 128, 'if-box'),
  step('cells-if', 16, 16, { kind: 'cells', title: 'Get Cells', subtitle: 'from B16' }, 'loop-box'),

  box('else-box', 32, 448, 224, 304),
  step('open-else', 32, 32, { kind: 'open', title: 'Open', subtitle: 'Test1.xlsx' }, 'else-box'),
  step(
    'cells-else',
    32,
    176,
    { kind: 'cells', title: 'Get Cells', subtitle: 'from C20' },
    'else-box',
  ),

  step('end', -80, 832, { kind: 'end', title: 'End' }),
]

function edge(source: string, target: string, data: BranchEdge['data'] = {}): BranchEdge {
  return {
    id: `${source}-${target}`,
    type: 'branch',
    source,
    target,
    data,
    selectable: false,
    focusable: false,
  }
}

// Green is listed after red so that shared line segments draw green.
export const edges: BranchEdge[] = [
  edge('start', 'open'),
  edge('open', 'else', { tone: 'red' }),
  edge('open', 'if', { tone: 'green' }),
  edge('else', 'else-box', { tone: 'red' }),
  edge('open-else', 'cells-else', { tone: 'red' }),
  edge('else-box', 'end', { tone: 'red', merge: true }),
  edge('if', 'if-box', { tone: 'green' }),
  edge('if-box', 'end', { tone: 'green', merge: true }),
]

// Joins the node above a deleted node to the node(s) below it. `removed` holds
// the lines that were deleted with it.
export function reconnect(id: string, removed: BranchEdge[], current: BranchEdge[]) {
  const above = removed.filter((e) => e.target === id)
  const below = removed.filter((e) => e.source === id)

  const bridges = above.flatMap((a) =>
    below.map((b) => edge(a.source, b.target, { ...a.data, ...b.data })),
  )

  // Green goes last so that shared line segments still draw green.
  return [...current, ...bridges].sort(
    (a, b) => Number(a.data?.tone === 'green') - Number(b.data?.tone === 'green'),
  )
}
