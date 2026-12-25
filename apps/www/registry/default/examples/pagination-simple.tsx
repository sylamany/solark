import { createSignal } from "solid-js"

import { Pagination, PaginationNext, PaginationPrevious } from "@/registry/default/ui/pagination"

const total = 95
const pageSize = 10

export default function PaginationSimple() {
  const [page, setPage] = createSignal(1)
  const start = () => (page() - 1) * pageSize + 1
  const end = () => Math.min(page() * pageSize, total)
  return (
    <div class="flex w-full max-w-md items-center justify-between gap-4">
      <p class="text-muted-foreground text-sm">
        Showing {start()}–{end()} of {total}
      </p>
      <Pagination count={total} pageSize={pageSize} page={page()} onPageChange={(d) => setPage(d.page)}>
        <PaginationPrevious />
        <PaginationNext />
      </Pagination>
    </div>
  )
}
