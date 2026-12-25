import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "controlled", title: "Controlled", description: "Control the current page with page and onPageChange." },
    { slug: "sibling-count", title: "Sibling and boundary count", description: "siblingCount and boundaryCount set how many pages show around the current one and at each end." },
    { slug: "simple", title: "Previous and next only", description: "Leave out PaginationItems for a compact footer with a range summary." },
    { slug: "links", title: "As links", description: 'Use type="link" and getPageUrl to render anchors with real URLs.' },
  ],
  apiNotes: [
    "Pagination wraps Ark UI's Pagination. Pagination accepts every Ark UI Root prop; the other parts accept the props of their Ark UI parts.",
  ],
  api: [
    {
      name: "Pagination",
      description: "The root nav element. Holds the page state.",
      props: [
        { name: "count", type: "number", required: true, description: "The total number of data items." },
        { name: "pageSize", type: "number", description: "Items per page (controlled)." },
        { name: "defaultPageSize", type: "number", default: "10", description: "Items per page when uncontrolled." },
        { name: "page", type: "number", description: "The current page (controlled), starting at 1." },
        { name: "defaultPage", type: "number", default: "1", description: "The initial page when uncontrolled." },
        { name: "onPageChange", type: "(details: { page: number; pageSize: number }) => void", description: "Called when the page changes." },
        { name: "onPageSizeChange", type: "(details: { pageSize: number }) => void", description: "Called when the page size changes." },
        { name: "siblingCount", type: "number", default: "1", description: "Pages shown on each side of the current page." },
        { name: "boundaryCount", type: "number", default: "1", description: "Pages always shown at the start and end." },
        { name: "type", type: '"button" | "link"', default: '"button"', description: "Render buttons, or anchors that use getPageUrl." },
        { name: "getPageUrl", type: "(details: { page: number; pageSize: number }) => string", description: 'The href of each page when type is "link".' },
      ],
    },
    {
      name: "PaginationItems",
      description: "Renders every page button from context, with an ellipsis where pages are skipped. Takes no props.",
    },
    {
      name: "PaginationItem",
      description: "A single page button. Its content defaults to the page number.",
      props: [{ name: "value", type: "number", required: true, description: "The page number." }],
      dataAttributes: [{ name: "data-selected", value: "Present on the current page." }],
    },
    {
      name: "PaginationEllipsis",
      description: "The ellipsis shown for skipped pages, with a screen reader label.",
      props: [{ name: "index", type: "number", required: true, description: "The position of the ellipsis in the page list." }],
    },
    {
      name: "PaginationPrevious",
      description: "Goes to the previous page. The label hides on small screens.",
      dataAttributes: [{ name: "data-disabled", value: "Present on the first page." }],
    },
    {
      name: "PaginationNext",
      description: "Goes to the next page. The label hides on small screens.",
      dataAttributes: [{ name: "data-disabled", value: "Present on the last page." }],
    },
  ],
} satisfies ComponentContent
