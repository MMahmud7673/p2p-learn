export function timeToPosition(time: string) {
  const [h, m] = time.split(":").map(Number);

  const startHour = 8; // calendar 08:00 da boshlanadi
  const totalMinutes = (h - startHour) * 60 + m;

  const pixelsPerMinute = 80 / 60; // 1 soat = 80px

  return totalMinutes * pixelsPerMinute;
}

export function durationToHeight(start: string, end: string) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);

  const minutes =
    eh * 60 + em - (sh * 60 + sm);

  const pixelsPerMinute = 80 / 60;

  return minutes * pixelsPerMinute;
}