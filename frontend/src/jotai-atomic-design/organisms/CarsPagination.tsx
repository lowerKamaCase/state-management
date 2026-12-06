import { Button } from '../atoms/Button';
import { Select } from '../atoms/Select';

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

interface CarsPaginationProps {
  pagination?: { total: number; totalPages: number };
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export function CarsPagination({
  pagination,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: CarsPaginationProps) {
  const totalPages = Math.max(pagination?.totalPages ?? 1, 1);
  const pages = Array.from({ length: totalPages }, (_, index) => {
    return index + 1;
  });
  return (
    <div className="group-between ad-pagination">
      <span className="text-dim">
        {pagination ? `${pagination.total} total` : ''}
      </span>
      <div className="pagination">
        <Button
          type="button"
          variant="icon"
          disabled={page <= 1}
          onClick={() => {
            onPageChange(page - 1);
          }}
        >
          Prev
        </Button>
        {pages.map((number) => {
          return (
            <Button
              key={number}
              type="button"
              variant="icon"
              className={number === page ? 'active' : undefined}
              onClick={() => {
                onPageChange(number);
              }}
            >
              {number}
            </Button>
          );
        })}
        <Button
          type="button"
          variant="icon"
          disabled={page >= totalPages}
          onClick={() => {
            onPageChange(page + 1);
          }}
        >
          Next
        </Button>
      </div>
      <div className="field ad-field-sm">
        <Select
          aria-label="Page size"
          value={pageSize}
          onChange={(event) => {
            onPageSizeChange(Number(event.currentTarget.value));
          }}
        >
          {PAGE_SIZE_OPTIONS.map((option) => {
            return (
              <option key={option} value={option}>
                {option} / page
              </option>
            );
          })}
        </Select>
      </div>
    </div>
  );
}
