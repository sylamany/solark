import type { ComponentContent } from "../types"

const htmlProps = (el: string) => [
  { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
  { name: "...props", type: `ComponentProps<"${el}">`, description: `Every native <${el}> attribute and event.` },
]

export default {
  examples: [
    {
      slug: "selectable",
      title: "Selectable rows",
      description:
        'Put a Checkbox in the first column and set data-state="selected" on a row to highlight it. The header checkbox selects all rows and shows an indeterminate state for a partial selection.',
    },
    {
      slug: "sortable",
      title: "Sortable columns",
      description:
        "Sort the rows with a memo and toggle the column and direction from ghost buttons in the header. aria-sort tells screen readers how the table is sorted.",
    },
    {
      slug: "with-actions",
      title: "Status badges and row actions",
      description: "Use a Badge for the status and a Menu for the actions of each row.",
    },
    {
      slug: "filter",
      title: "Filtering",
      description: "Filter the rows with an Input, and show an empty-state row when nothing matches.",
    },
  ],
  apiNotes: [
    "Table is plain HTML styled with Tailwind; it has no Ark UI dependency. Every part accepts the native attributes of the element it renders.",
    "For sorting, filtering and pagination, keep the data in signals or memos and render the rows with For, as in the examples.",
  ],
  api: [
    {
      name: "Table",
      description:
        "Renders a table inside a container (data-slot table-container) that scrolls sideways when the table is wider than its parent. class goes on the table, not the container.",
      props: htmlProps("table"),
    },
    { name: "TableHeader", description: "The thead. Rows in it get a bottom border.", props: htmlProps("thead") },
    { name: "TableBody", description: "The tbody. The last row has no bottom border.", props: htmlProps("tbody") },
    {
      name: "TableFooter",
      description: "The tfoot, with a muted background and medium-weight text, for totals.",
      props: htmlProps("tfoot"),
    },
    {
      name: "TableRow",
      description: 'A tr with a hover background. Set data-state="selected" to highlight it as selected.',
      props: htmlProps("tr"),
      dataAttributes: [{ name: "data-state", value: '"selected" (set by you) gives the row the muted background' }],
    },
    {
      name: "TableHead",
      description: "A th for column headings. Use scope, colSpan or aria-sort as on a native th.",
      props: htmlProps("th"),
    },
    {
      name: "TableCell",
      description: "A td. Content doesn't wrap; add whitespace-normal to a cell that should.",
      props: htmlProps("td"),
    },
    {
      name: "TableCaption",
      description: "A caption shown below the table. It also names the table for screen readers.",
      props: htmlProps("caption"),
    },
  ],
} satisfies ComponentContent
