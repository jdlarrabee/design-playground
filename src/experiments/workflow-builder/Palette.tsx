import {
  ChevronUp,
  CircleAlert,
  Code,
  File,
  FileInput,
  FileOutput,
  FileSpreadsheet,
  FileUp,
  History,
  Mail,
  MousePointerClick,
  Route,
  ScanText,
  Variable,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from './ui/input'
import { Separator } from './ui/separator'

const categories: [LucideIcon, string][] = [
  [History, 'Recent'],
  [Route, 'Flow control'],
  [MousePointerClick, 'Mouse'],
  [CircleAlert, 'Errors'],
  [Code, 'Scripts'],
  [Mail, 'Email'],
  [FileSpreadsheet, 'Spreadsheets'],
  [ScanText, 'OCR'],
  [File, 'Files'],
]

const groups: { name: string; actions: [LucideIcon, string][] }[] = [
  {
    name: 'Excel',
    actions: [
      [FileUp, 'Open'],
      [FileOutput, 'Get Cells'],
      [FileInput, 'Close'],
    ],
  },
  { name: 'CSV', actions: [[FileUp, 'Open']] },
]

export function Palette() {
  return (
    <aside className="flex shrink-0 border-r bg-background">
      <nav className="flex w-[72px] flex-col items-center gap-4 border-r py-5">
        {categories.map(([Icon, label], i) => (
          <Button
            key={label}
            variant="ghost"
            aria-label={label}
            className={i === 0 ? 'size-8 bg-muted' : 'size-8'}
          >
            <Icon className="size-[18px]" />
          </Button>
        ))}
        <Separator className="w-8!" />
        <Button variant="ghost" className="size-8" aria-label="Variables">
          <Variable className="size-[18px]" />
        </Button>
      </nav>

      <div className="w-[200px] overflow-y-auto px-5 py-5">
        <h2 className="mb-5 text-sm font-semibold">Recent</h2>
        <Input placeholder="Type to filter" className="h-8 border-transparent bg-muted" />

        {groups.map((group) => (
          <section key={group.name} className="mt-8">
            <h3 className="flex items-center justify-between text-xs text-muted-foreground">
              {group.name}
              <ChevronUp className="size-4" />
            </h3>
            <ul className="mt-6 grid grid-cols-2 gap-y-6">
              {group.actions.map(([Icon, label]) => (
                <li key={label} className="flex flex-col items-center gap-2 text-xs">
                  <Icon className="size-5" />
                  {label}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </aside>
  )
}
