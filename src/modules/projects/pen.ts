/** A project's colour as a pen that still reads on either paper. */
export function pen(color?: string) {
  return color ? `color-mix(in oklab, ${color} var(--pen-mix), var(--ink))` : 'var(--ink)'
}
