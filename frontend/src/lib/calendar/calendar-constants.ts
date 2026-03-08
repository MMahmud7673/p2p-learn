export const CAL_START_HOUR = 0;
export const CAL_END_HOUR = 23;
export const ROW_HEIGHT_PX = 80;

export function buildHours() {
  const hours: string[] = [];
  for (let h = CAL_START_HOUR; h <= CAL_END_HOUR; h++) {
    hours.push(String(h).padStart(2, "0") + ":00");
  }
  return hours;
}

export function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function minutesToTopPx(minutesFromStart: number) {
  const pxPerMinute = ROW_HEIGHT_PX / 60;
  return minutesFromStart * pxPerMinute;
}

export function timeToTopPx(time: string) {
  const startMinutes = CAL_START_HOUR * 60;
  const t = timeToMinutes(time);
  return minutesToTopPx(t - startMinutes);
}

export function durationToHeightPx(start: string, end: string) {
  const minutes = timeToMinutes(end) - timeToMinutes(start);
  const pxPerMinute = ROW_HEIGHT_PX / 60;
  return Math.max(10, minutes * pxPerMinute);
}

export function pxToTime(y: number) {
  const pxPerMinute = ROW_HEIGHT_PX / 60;
  const minutesFromStart = Math.max(0, Math.floor(y / pxPerMinute));
  const totalMinutes = CAL_START_HOUR * 60 + minutesFromStart;

  const hh = Math.floor(totalMinutes / 60);
  const mm = totalMinutes % 60;

  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export function roundToNext30Minutes(time: string) {
  let [h, m] = time.split(":").map(Number);
  if (m === 0 || m === 30) return time;
  if (m < 30) m = 30;
  else {
    m = 0;
    h += 1;
  }
  if (h > 23) h = 23;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}