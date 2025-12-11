export function addMinutes(date: Date, minutes: number): Date {
  const result = new Date(date.getTime());
  result.setMinutes(result.getMinutes() + minutes);
  return result;
}
