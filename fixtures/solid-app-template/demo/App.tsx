import { createSignal, For } from "solid-js"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion"
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar"
import { Badge } from "~/components/ui/badge"
import { Button } from "~/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import { Checkbox, CheckboxLabel } from "~/components/ui/checkbox"
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerLabel,
  ColorPickerSwatch,
  ColorPickerSwatchGroup,
  parseColor,
} from "~/components/ui/color-picker"
import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
  DatePickerLabel,
  parseDate,
} from "~/components/ui/date-picker"
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from "~/components/ui/floating-panel"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  useFilter,
  useListCollection,
} from "~/components/ui/combobox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from "~/components/ui/pagination"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
  MenuTrigger,
} from "~/components/ui/menu"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "~/components/ui/navigation-menu"
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover"
import { Progress } from "~/components/ui/progress"
import { QrCode, QrCodeOverlay } from "~/components/ui/qr-code"
import { RadioGroup, RadioGroupItem, RadioGroupLabel } from "~/components/ui/radio-group"
import { ScrollArea, ScrollBar } from "~/components/ui/scroll-area"
import {
  createListCollection,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select"
import { Separator } from "~/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "~/components/ui/sidebar"
import { SignaturePad, SignaturePadLabel } from "~/components/ui/signature-pad"
import { Slider, SliderLabel, SliderValue } from "~/components/ui/slider"
import { Switch, SwitchLabel } from "~/components/ui/switch"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs"
import { Textarea } from "~/components/ui/textarea"
import { Toaster, toaster } from "~/components/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip"

const fruits = createListCollection({
  items: [
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Blueberry", value: "blueberry" },
  ],
})

/** The sidebar takes over the window, so it gets a page of its own: /?sidebar. */
function SidebarPage() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>Acme</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="Home">
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox">
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <p>Page content</p>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default function App() {
  if (new URLSearchParams(location.search).has("sidebar")) return <SidebarPage />
  const [progress, setProgress] = createSignal(40)
  const [picked, setPicked] = createSignal("")
  const [strokes, setStrokes] = createSignal(0)
  const [statusBar, setStatusBar] = createSignal(true)
  const filters = useFilter({ sensitivity: "base" })
  const frameworks = useListCollection({
    initialItems: ["Solid", "React", "Svelte", "Vue"].map((label) => ({ label, value: label.toLowerCase() })),
    filter: (text, query) => filters.contains(text, query),
  })

  return (
    <main class="mx-auto flex max-w-3xl flex-col gap-8 p-8">
      <div class="flex flex-wrap items-center gap-2">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button asChild={(props) => <a href="#top" {...props()} />}>As a link</Button>
        <Badge>Badge</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>Deploy your new project in one click.</CardDescription>
        </CardHeader>
        <CardContent class="grid gap-4">
          <div class="grid gap-2">
            <Label for="name">Name</Label>
            <Input id="name" placeholder="Name of your project" />
          </div>
          <Textarea placeholder="Notes" />
          <Select collection={fruits}>
            <SelectTrigger class="w-48">
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <For each={fruits.items}>
                  {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
                </For>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Combobox
            collection={frameworks.collection()}
            onInputValueChange={(e) => frameworks.filter(e.reason === "input-change" ? e.inputValue : "")}
          >
            <ComboboxInput class="w-48" placeholder="Pick a framework" />
            <ComboboxContent>
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              <For each={frameworks.collection().items}>
                {(item) => <ComboboxItem item={item}>{item.label}</ComboboxItem>}
              </For>
            </ComboboxContent>
          </Combobox>
          <Checkbox defaultChecked>
            <CheckboxLabel>Accept terms</CheckboxLabel>
          </Checkbox>
          <Switch>
            <SwitchLabel>Airplane mode</SwitchLabel>
          </Switch>
        </CardContent>
        <CardFooter class="justify-between">
          <Button variant="outline" onClick={() => setProgress((p) => Math.max(0, p - 10))}>
            Less
          </Button>
          <Button onClick={() => setProgress((p) => Math.min(100, p + 10))}>More</Button>
        </CardFooter>
      </Card>

      <Progress value={progress()} />
      <Separator />

      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account settings.</TabsContent>
        <TabsContent value="password">Password settings.</TabsContent>
      </Tabs>

      <Accordion collapsible defaultValue={["item-1"]}>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>Yes. Ark UI handles focus and keyboard.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it styled?</AccordionTrigger>
          <AccordionContent>Yes, with Tailwind CSS.</AccordionContent>
        </AccordionItem>
      </Accordion>

      <div class="flex items-center gap-4">
        <Avatar>
          <AvatarImage src="/avatar.png" alt="User" />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>

        <Dialog>
          <DialogTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
            Open dialog
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>Make changes to your profile here.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Sheet>
          <SheetTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
            Open sheet
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Settings</SheetTitle>
              <SheetDescription>Change your settings here.</SheetDescription>
            </SheetHeader>
            <SheetClose asChild={(props) => <Button variant="outline" {...props()} />}>
              Done
            </SheetClose>
          </SheetContent>
        </Sheet>

        <Sheet>
          <SheetTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
            Open left sheet
          </SheetTrigger>
          <SheetContent side="left">
            <SheetTitle>Menu</SheetTitle>
          </SheetContent>
        </Sheet>

        <Menu onSelect={(d) => setPicked(d.value)}>
          <MenuTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
            Open menu
          </MenuTrigger>
          <MenuContent>
            <MenuLabel>My account</MenuLabel>
            <MenuItem value="profile">
              Profile
              <MenuShortcut>⇧⌘P</MenuShortcut>
            </MenuItem>
            <MenuCheckboxItem value="status-bar" checked={statusBar()} onCheckedChange={setStatusBar}>
              Status bar
            </MenuCheckboxItem>
            <MenuSub>
              <MenuSubTrigger>More</MenuSubTrigger>
              <MenuContent>
                <MenuItem value="export">Export</MenuItem>
              </MenuContent>
            </MenuSub>
            <MenuSeparator />
            <MenuItem value="logout" variant="destructive">
              Log out
            </MenuItem>
          </MenuContent>
        </Menu>
        <span data-testid="menu-picked">{picked()}</span>

        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="products">
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#analytics">Analytics</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="resources">
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#blog">Blog</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="docs">
              <NavigationMenuLink href="#docs" current class={navigationMenuTriggerStyle()}>
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <Popover>
          <PopoverTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
            Open popover
          </PopoverTrigger>
          <PopoverContent>Place content for the popover here.</PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger asChild={(props) => <Button variant="ghost" {...props()} />}>
            Hover
          </TooltipTrigger>
          <TooltipContent>Add to library</TooltipContent>
        </Tooltip>

        <Button
          variant="outline"
          onClick={() => toaster.create({ title: "Saved", description: "Your changes are saved." })}
        >
          Show toast
        </Button>

        <FloatingPanel>
          <FloatingPanelTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
            Open panel
          </FloatingPanelTrigger>
          <FloatingPanelContent>
            <FloatingPanelHeader>
              <FloatingPanelTitle>Notes</FloatingPanelTitle>
            </FloatingPanelHeader>
            <FloatingPanelBody>Drag me by the header, resize me from any edge.</FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>
      </div>
      <Pagination count={100} pageSize={10}>
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext />
      </Pagination>
      <ScrollArea data-demo="rows" class="h-40 w-48 rounded-md border">
        <div class="p-4">
          <For each={Array.from({ length: 30 })}>{(_, i) => <div>Row {i() + 1}</div>}</For>
        </div>
      </ScrollArea>
      <ScrollArea data-demo="wide" class="h-40 w-48 rounded-md border">
        <div class="h-80 w-96 p-4">Wide and tall content.</div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      <ScrollArea data-demo="short" class="h-40 w-48 rounded-md border">
        <div class="p-4">Nothing to scroll.</div>
      </ScrollArea>
      <Slider data-demo="volume" name="volume" defaultValue={[50]} class="w-60">
        <div class="flex justify-between">
          <SliderLabel>Volume</SliderLabel>
          <SliderValue />
        </div>
      </Slider>
      <Slider data-demo="price" defaultValue={[20, 80]} getAriaLabel={(d) => ["Minimum price", "Maximum price"][d.index]!} class="w-60" />
      <Slider data-demo="eq" orientation="vertical" defaultValue={[30]} getAriaLabel={() => "Bass"} class="h-32" />
      <SignaturePad class="w-80" onDrawEnd={(d) => setStrokes(d.paths.length)}>
        <SignaturePadLabel>Sign here</SignaturePadLabel>
      </SignaturePad>
      <span data-testid="signature-strokes">{strokes()}</span>
      <DatePicker data-demo="due" defaultValue={[parseDate("2026-03-15")]}>
        <DatePickerLabel>Due date</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
      <DatePicker data-demo="trip" selectionMode="range" defaultFocusedValue={parseDate("2026-07-01")}>
        <DatePickerLabel>Trip</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
      <ColorPicker name="accent" defaultValue={parseColor("#3b82f6")}>
        <ColorPickerLabel>Accent color</ColorPickerLabel>
        <ColorPickerControl />
        <ColorPickerContent>
          <ColorPickerSwatchGroup>
            <For each={["#ef4444", "#22c55e", "#3b82f6"]}>
              {(color) => <ColorPickerSwatch value={color} />}
            </For>
          </ColorPickerSwatchGroup>
        </ColorPickerContent>
      </ColorPicker>
      <RadioGroup defaultValue="all">
        <RadioGroupLabel>Notify me about</RadioGroupLabel>
        <RadioGroupItem value="all">All new messages</RadioGroupItem>
        <RadioGroupItem value="mentions">Direct messages and mentions</RadioGroupItem>
        <RadioGroupItem value="none">Nothing</RadioGroupItem>
      </RadioGroup>
      <div class="flex gap-4">
        <QrCode data-demo="site" value="https://example.com" class="size-32" />
        <QrCode data-demo="other" value="https://example.org" encoding={{ ecc: "H" }} class="size-32">
          <QrCodeOverlay class="size-6 rounded-sm bg-white" />
        </QrCode>
      </div>
      <Table class="w-96">
        <TableCaption>Recent invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead class="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV001</TableCell>
            <TableCell class="text-right">$250.00</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell>INV002</TableCell>
            <TableCell class="text-right">$150.00</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell class="text-right">$400.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <Toaster />
    </main>
  )
}
