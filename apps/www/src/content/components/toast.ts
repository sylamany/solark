import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "types",
      title: "Types",
      description:
        "Use toaster.success, warning, error and loading to set the toast type. Each gets its own icon and colour; info is Ark's default type, so it stays neutral like a plain toaster.create().",
    },
    {
      slug: "promise",
      title: "Promise",
      description: "toaster.promise shows a loading toast and replaces it with a success or error toast when the promise settles.",
    },
    {
      slug: "persistent",
      title: "Persistent",
      description: "Set duration to Infinity to keep a toast until the user acts. toaster.dismiss() with no id closes all toasts.",
    },
  ],
  apiNotes: [
    "Render Toaster once in your app, then call toaster from anywhere. The toaster is created with Ark UI's createToaster (placement bottom-end, overlapping stack).",
    "Rendering a second Toaster for the same toaster would show every toast twice.",
    "Toast types are styled through data-type: success (green), warning (amber) and error (destructive) get a coloured icon and title, loading gets a spinner. Restyle them with the data-[type=...] classes in toast.tsx.",
  ],
  api: [
    {
      name: "Toaster",
      description: "Renders the toast stack in a portal. Mount it once, e.g. in your root layout.",
      props: [{ name: "class", type: "string", description: "Extra classes for every toast, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-type", value: '"success" | "error" | "loading" | "info" | "warning". Drives the icon and colour; info (the default) has none.' },
        { name: "data-placement", value: "The toaster placement, e.g. bottom-end" },
        { name: "data-paused", value: "Present while the timer is paused (hover or focus)" },
        { name: "data-overlap", value: "Present when toasts are stacked on top of each other" },
      ],
    },
    {
      name: "toaster",
      description: "The toast store. Call its methods to show, update and dismiss toasts.",
      props: [
        {
          name: "create",
          type: "(options) => string",
          description: "Shows a toast and returns its id. Options: title, description, type, duration, action, closable, id.",
        },
        {
          name: "success / error / warning / info / loading",
          type: "(options) => void",
          description: "Shortcuts for create with that type.",
        },
        {
          name: "promise",
          type: "(promise, { loading, success?, error? }) => { id, unwrap }",
          description: "Shows a loading toast, then a success or error toast when the promise settles. success and error can be functions of the result.",
        },
        { name: "update", type: "(id: string, options) => string", description: "Changes an existing toast." },
        { name: "dismiss", type: "(id?: string) => void", description: "Closes a toast, or all toasts when no id is given." },
        { name: "remove", type: "(id?: string) => void", description: "Removes a toast immediately, without the exit animation." },
        { name: "pause / resume", type: "(id?: string) => void", description: "Pauses or resumes the auto-dismiss timer." },
        {
          name: "options.duration",
          type: "number",
          description: "How long the toast stays, in milliseconds. Infinity keeps it until dismissed.",
        },
        {
          name: "options.action",
          type: "{ label: string; onClick: () => void }",
          description: "Renders a button in the toast. Clicking it runs onClick and closes the toast.",
        },
      ],
    },
  ],
} satisfies ComponentContent
