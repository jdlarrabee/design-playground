import { BaseEdge, getSmoothStepPath, type Edge, type EdgeProps, type EdgeTypes } from '@xyflow/react'

export type BranchEdge = Edge<{ tone?: 'green' | 'red'; merge?: boolean }, 'branch'>

const strokes = { green: 'var(--wf-green)', red: 'var(--wf-red)' }

function Branch({ data, ...props }: EdgeProps<BranchEdge>) {
  const [path] = getSmoothStepPath({
    ...props,
    borderRadius: 16,
    // Branches split and merge at the same height, however long each one is.
    centerY: data?.merge ? props.targetY - 32 : data?.tone ? props.sourceY + 36 : undefined,
  })

  return (
    <BaseEdge
      path={path}
      style={{ stroke: data?.tone ? strokes[data.tone] : 'var(--wf-line)', strokeWidth: 1.5 }}
    />
  )
}

export const edgeTypes: EdgeTypes = { branch: Branch }
