import {
  Diamond,
  FileOutput,
  FileUp,
  Play,
  RotateCw,
  Square,
  type LucideIcon,
} from 'lucide-react'

export const kinds = {
  start: [Play, 'bg-(--wf-green)'],
  if: [Diamond, 'bg-(--wf-green)'],
  else: [Diamond, 'bg-(--wf-red)'],
  end: [Square, 'bg-(--wf-red)'],
  loop: [RotateCw, 'bg-(--wf-purple)'],
  open: [FileUp, 'bg-(--wf-blue)'],
  cells: [FileOutput, 'bg-(--wf-blue)'],
} satisfies Record<string, [LucideIcon, string]>
