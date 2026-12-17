// How the student's keys and clicks become moves (docs/specs/site/interactions.md).

export type Move = 'forward' | 'back';

// The move for a key press, or undefined for any other key. Keys held with Ctrl, Alt or Meta are
// the browser's own shortcuts and are left alone.
export function moveForKey(event: {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
}): Move | undefined {
  if (event.ctrlKey || event.altKey || event.metaKey) return undefined;
  if (event.key === 'ArrowRight' || event.key === ' ') return 'forward';
  if (event.key === 'ArrowLeft') return 'back';
  return undefined;
}

// A click goes forward unless it is part of selecting text: some text was already selected when
// the mouse went down (the click only clears it), or some is selected now (a drag or double click).
export function clickGoesForward(selectedAtMouseDown: boolean, selectedNow: boolean): boolean {
  return !selectedAtMouseDown && !selectedNow;
}

// Is some text selected in the page right now?
export function hasSelectedText(selection: Pick<Selection, 'isCollapsed' | 'toString'> | null): boolean {
  return selection !== null && !selection.isCollapsed && selection.toString() !== '';
}
