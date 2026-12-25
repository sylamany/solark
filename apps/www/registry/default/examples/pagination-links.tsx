import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination"

export default function PaginationLinks() {
  return (
    // type="link" renders anchors; getPageUrl builds each href.
    <Pagination
      count={60}
      pageSize={10}
      defaultPage={2}
      type="link"
      getPageUrl={({ page }) => `?page=${page}`}
    >
      <PaginationPrevious />
      <PaginationItems />
      <PaginationNext />
    </Pagination>
  )
}
