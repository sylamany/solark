import { Pagination as PaginationPrimitive } from "@ark-ui/solid/pagination"
import { ChevronLeftIcon, ChevronRightIcon, EllipsisIcon } from "lucide-solid"
import { For, Show, splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { buttonVariants } from "@/registry/default/ui/button"

// With `type="link"`, Ark marks unavailable links with aria-disabled instead of disabled.
const ariaDisabled = "aria-disabled:pointer-events-none aria-disabled:opacity-50"

function Pagination(props: PaginationPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <PaginationPrimitive.Root
      data-slot="pagination"
      class={cn("flex flex-wrap items-center justify-center gap-1", local.class)}
      {...others}
    />
  )
}

type PaginationItemProps = Omit<PaginationPrimitive.ItemProps, "type" | "value"> & {
  value: number
}

function PaginationItem(props: PaginationItemProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <PaginationPrimitive.Item
      data-slot="pagination-item"
      class={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "data-selected:bg-background data-selected:border data-selected:shadow-xs dark:data-selected:bg-input/30 dark:data-selected:border-input",
        local.class
      )}
      {...others}
      type="page"
    >
      {local.children ?? props.value}
    </PaginationPrimitive.Item>
  )
}

function PaginationEllipsis(props: PaginationPrimitive.EllipsisProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <PaginationPrimitive.Ellipsis
      data-slot="pagination-ellipsis"
      class={cn("flex size-9 items-center justify-center", local.class)}
      {...others}
    >
      <EllipsisIcon class="size-4" aria-hidden="true" />
      <span class="sr-only">More pages</span>
    </PaginationPrimitive.Ellipsis>
  )
}

/** Every page button, with an ellipsis where pages are skipped. */
function PaginationItems() {
  return (
    <PaginationPrimitive.Context>
      {(pagination) => (
        // Keyed by number (ellipses are negative), so buttons keep focus when the page changes.
        <For each={pagination().pages.map((page, i) => (page.type === "page" ? page.value : -i))}>
          {(key) => (
            <Show when={key > 0} fallback={<PaginationEllipsis index={-key} />}>
              <PaginationItem value={key} />
            </Show>
          )}
        </For>
      )}
    </PaginationPrimitive.Context>
  )
}

function PaginationPrevious(props: PaginationPrimitive.PrevTriggerProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <PaginationPrimitive.PrevTrigger
      data-slot="pagination-previous"
      class={cn(buttonVariants({ variant: "ghost" }), ariaDisabled, local.class)}
      {...others}
    >
      <ChevronLeftIcon />
      <span class="hidden sm:block">Previous</span>
    </PaginationPrimitive.PrevTrigger>
  )
}

function PaginationNext(props: PaginationPrimitive.NextTriggerProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <PaginationPrimitive.NextTrigger
      data-slot="pagination-next"
      class={cn(buttonVariants({ variant: "ghost" }), ariaDisabled, local.class)}
      {...others}
    >
      <span class="hidden sm:block">Next</span>
      <ChevronRightIcon />
    </PaginationPrimitive.NextTrigger>
  )
}

export {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
}
export type { PaginationItemProps }
