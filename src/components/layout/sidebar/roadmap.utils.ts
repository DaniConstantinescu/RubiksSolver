export function getConnectorClasses(isFirst: boolean, isLast: boolean): string {
  if (isFirst) return "top-5 bottom-0";
  if (isLast) return "top-0 h-5";
  return "top-0 bottom-0";
}
