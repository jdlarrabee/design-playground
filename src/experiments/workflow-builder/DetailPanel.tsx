import { kinds } from './kinds'
import type { StepNode } from './nodes'
import { Checkbox } from './ui/checkbox'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Separator } from './ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'

function Option({ value, label }: { value: string; label: string }) {
  return (
    <Label className="font-normal">
      <RadioGroupItem value={value} />
      {label}
    </Label>
  )
}

function Check({ label }: { label: string }) {
  return (
    <Label className="font-normal">
      <Checkbox />
      {label}
    </Label>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-sm">{title}</h3>
      {children}
    </section>
  )
}

function OpenForm() {
  return (
    <Tabs defaultValue="basic" className="gap-6">
      <TabsList className="gap-3 bg-transparent p-0">
        {['Basic', 'Advanced'].map((name) => (
          <TabsTrigger
            key={name}
            value={name.toLowerCase()}
            className="px-4 data-active:bg-muted data-active:shadow-none!"
          >
            {name}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="basic" className="flex flex-col gap-6">
        <Section title="Open file">
          <RadioGroup defaultValue="file" className="gap-3">
            <Option value="file" label="Select a file" />
            <Input
              aria-label="File"
              placeholder="Select a file..."
              className="border-transparent bg-muted"
            />
            <Option value="variable" label="Select an existing file variable" />
          </RadioGroup>
        </Section>
        <Separator />
        <Section title="Open in">
          <RadioGroup defaultValue="read" className="gap-3">
            <Option value="read" label="Read only mode" />
            <Option value="edit" label="Edit mode" />
          </RadioGroup>
        </Section>
        <Separator />
        <Section title="Options">
          <Check label="Password is required" />
          <Check label="Open specific sheet" />
        </Section>
        <Separator />
        <Section title="Header Row">
          <Check label="Sheet contains a header row" />
        </Section>
      </TabsContent>

      <TabsContent value="advanced" className="text-muted-foreground">
        No advanced settings yet.
      </TabsContent>
    </Tabs>
  )
}

// "nokey" stops Delete and Backspace here from removing the selected node.
const panel = 'nokey flex w-[336px] shrink-0 flex-col gap-6 overflow-y-auto border-l bg-background p-5'

export function DetailPanel({ node }: { node?: StepNode }) {
  if (!node) {
    return (
      <aside className={panel}>
        <p className="text-sm text-muted-foreground">Select a step to see its details.</p>
      </aside>
    )
  }

  const { kind, title, subtitle } = node.data
  const [Icon, color] = kinds[kind]

  return (
    <aside className={panel}>
      <header className="flex items-center gap-3">
        <div className={`flex size-12 items-center justify-center rounded-2xl text-white ${color}`}>
          <Icon className="size-5" />
        </div>
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          {subtitle && <p className="font-mono text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </header>
      <Separator />

      {kind === 'open' ? (
        <OpenForm key={node.id} />
      ) : (
        <p className="text-sm text-muted-foreground">No settings for this step yet.</p>
      )}
    </aside>
  )
}
