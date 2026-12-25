import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination"

export default function PaginationSiblingCount() {
  return (
    // Two pages on each side of the current one, two at each end.
    <Pagination count={500} pageSize={10} defaultPage={20} siblingCount={2} boundaryCount={2}>
      <PaginationPrevious />
      <PaginationItems />
      <PaginationNext />
    </Pagination>
  )
}
