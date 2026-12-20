import { createSignal } from "solid-js"

import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination"

export default function PaginationControlled() {
  const [page, setPage] = createSignal(3)
  return (
    <div class="flex flex-col items-center gap-3">
      <Pagination count={120} pageSize={10} page={page()} onPageChange={(d) => setPage(d.page)}>
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext />
      </Pagination>
      <p class="text-muted-foreground text-sm">Page {page()} of 12</p>
    </div>
  )
}
