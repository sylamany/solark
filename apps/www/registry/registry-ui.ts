import type { RegistryItem } from "../../../packages/cli/src/registry/schema"

// Ark UI v6 is the Solid 2 version; a bare name would install v5 (npm "latest") for now.
const ARK = "@ark-ui/solid@^6.0.0-next.1"
const ICONS = "@lucide/solid"
const CVA = "class-variance-authority"

/** Shorthand for a single-file ui item at registry/default/ui/<name>.tsx. */
function ui(
  name: string,
  description: string,
  dependencies: string[] = [],
  registryDependencies: string[] = []
): RegistryItem {
  return {
    name,
    type: "registry:ui",
    title: name
      .split("-")
      .map((w) => w[0]!.toUpperCase() + w.slice(1))
      .join(" "),
    description,
    dependencies,
    registryDependencies: ["utils", ...registryDependencies],
    files: [{ path: `registry/default/ui/${name}.tsx`, type: "registry:ui" }],
  }
}

export const ui_items: RegistryItem[] = [
  ui("accordion", "Vertically stacked headings that each reveal a section.", [ARK, ICONS]),
  ui("avatar", "An image with a fallback for representing a user.", [ARK]),
  ui("badge", "A small label for status or counts.", [ARK, CVA]),
  ui("button", "A button, or something that looks like one.", [ARK, CVA]),
  ui("card", "A container with header, content and footer."),
  ui("checkbox", "A control that toggles between checked and not checked.", [ARK, ICONS]),
  ui("color-picker", "A control for picking a color, with a hex field and a popup picker.", [ARK, ICONS]),
  ui("combobox", "A text field with a filtered list of options to pick from.", [ARK, ICONS]),
  ui("date-picker", "A field for a date or a date range, with a calendar to pick from.", [ARK, ICONS]),
  ui("dialog", "A window over the page that asks for attention.", [ARK, ICONS]),
  ui("floating-panel", "A window you can drag, resize, minimize and maximize.", [ARK, ICONS]),
  ui("input", "A text field."),
  ui("label", "An accessible label for a control.", [ARK]),
  ui("menu", "A list of actions or options, opened by a button.", [ARK, ICONS]),
  ui("navigation-menu", "Links for site navigation, with panels of more links that open from the bar.", [ARK, ICONS]),
  ui("pagination", "Buttons for moving between pages of content.", [ARK, ICONS], ["button"]),
  ui("popover", "Rich content in a floating panel, opened by a button.", [ARK]),
  ui("progress", "A bar showing how far a task has got.", [ARK]),
  { ...ui("qr-code", "A QR code drawn from a text or link.", [ARK]), title: "QR Code" },
  ui("radio-group", "A set of options where only one can be picked.", [ARK]),
  ui("scroll-area", "A scrollable region with styled scrollbars.", [ARK]),
  ui("select", "A list of options to pick from, opened by a button.", [ARK, ICONS]),
  ui("separator", "A line that separates content.", [ARK]),
  ui("sheet", "A panel that slides in from an edge of the screen.", [ARK, ICONS]),
  ui("sidebar", "A side panel for app navigation that collapses to icons or hides.", [ARK, ICONS, CVA], ["button", "sheet", "tooltip"]),
  ui("signature-pad", "A box to draw a signature in, with a button to clear it.", [ARK, ICONS]),
  ui("slider", "A handle you drag along a track to pick a value or a range.", [ARK]),
  ui("switch", "A control that turns an option on or off.", [ARK]),
  ui("table", "A responsive table for rows of data, with header, footer and caption."),
  ui("tabs", "Layered sections of content shown one at a time.", [ARK]),
  ui("textarea", "A multi-line text field."),
  ui("toast", "A short message that pops up and goes away on its own.", [ARK, ICONS]),
  ui("tooltip", "A short label shown on hover or focus.", [ARK]),
]
