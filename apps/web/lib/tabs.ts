import type { KeyboardEvent } from 'react';

/**
 * Arrow keys, Home and End move between tabs (QA 2026-11-23), as screen-reader and keyboard users expect.
 * Put it on the role="tablist" element; give the selected tab tabIndex 0 and the others -1.
 */
export function onTabListKeyDown(event: KeyboardEvent<HTMLElement>) {
  const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')];
  const current = tabs.indexOf(document.activeElement as HTMLElement);
  if (current < 0) return;
  const target =
    event.key === 'ArrowRight' || event.key === 'ArrowDown'
      ? (current + 1) % tabs.length
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        ? (current - 1 + tabs.length) % tabs.length
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? tabs.length - 1
            : null;
  if (target === null) return;
  event.preventDefault();
  tabs[target]!.focus();
  tabs[target]!.click();
}
