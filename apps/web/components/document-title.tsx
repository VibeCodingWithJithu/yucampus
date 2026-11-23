'use client';

import { useEffect } from 'react';

/** Names the browser tab after the screen (QA 2026-11-23: every signed-in tab said only "YuCampus"). */
export function DocumentTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = `${title} · YuCampus`;
  }, [title]);
  return null;
}
