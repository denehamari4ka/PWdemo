export function getDayFromToday(offset: number): number {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.getDate();
}
