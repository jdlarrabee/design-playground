import { ArrowLeft, Box, Bug, Check, CircleAlert, EllipsisVertical, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from './ui/tabs'

export function TopBar() {
  return (
    <header className="grid h-[72px] shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b bg-background px-2">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-lg" aria-label="Back">
          <ArrowLeft className="size-5" />
        </Button>
        <div className="flex size-10 items-center justify-center rounded-sm border-2 border-(--wf-purple)/70 text-(--wf-purple)">
          <Box className="size-5" />
        </div>
        <h1 className="text-sm font-semibold">My First Bot</h1>
      </div>

      <Tabs defaultValue="chart">
        <TabsList className="gap-3 bg-transparent group-data-horizontal/tabs:h-10">
          {['Chart', 'Table', 'Split'].map((name) => (
            <TabsTrigger
              key={name}
              value={name.toLowerCase()}
              className="px-4 data-active:bg-muted data-active:shadow-none!"
            >
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="flex items-center justify-end gap-3">
        <span className="mr-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Check className="size-4" /> Saved
        </span>
        <Button variant="outline" className="size-10" aria-label="Debug">
          <Bug className="size-5" />
        </Button>
        <Button variant="outline" className="size-10" aria-label="Problems">
          <CircleAlert className="size-5" />
        </Button>
        <Button className="size-10" aria-label="Run">
          <Play className="size-4" />
        </Button>
        <Button variant="outline" className="size-10" aria-label="More">
          <EllipsisVertical className="size-5" />
        </Button>
      </div>
    </header>
  )
}
