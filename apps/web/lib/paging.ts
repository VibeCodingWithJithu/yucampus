import { useEffect } from 'react';

/**
 * After a delete or a filter change empties the last page, move back to the last page that has rows
 * (QA 2026-11-23: the list showed "Page 3 of 2" with nothing in it). `pages` is null until the list has loaded.
 */
export function useClampPage(page: number, pages: number | null, setPage: (page: number) => void) {
  useEffect(() => {
    if (pages !== null && page > pages) setPage(pages);
  }, [page, pages, setPage]);
}
