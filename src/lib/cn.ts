/** Joins class names with spaces, skipping false, null, undefined and empty values. */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
