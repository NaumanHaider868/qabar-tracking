export function formatClock(time: string): string {
  const [hourText, minuteText] = time.split(':');
  const hour = Number(hourText);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const twelve = hour % 12 || 12;
  return `${twelve}:${minuteText} ${suffix}`;
}

export function clockToMinutes(time: string): number {
  const [hourText, minuteText] = time.split(':');
  return Number(hourText) * 60 + Number(minuteText);
}
