import { CAL_START_HOUR, CAL_END_HOUR, ROW_HEIGHT_PX } from "./calendar-constants";

export function getCurrentTimeTopPx() {
  const now = new Date();
  const totalMinutes = now.getHours() * 60 + now.getMinutes();

  const startMinutes = CAL_START_HOUR * 60;
  const endMinutes = (CAL_END_HOUR + 1) * 60;

  if (totalMinutes < startMinutes || totalMinutes > endMinutes) {
    return null;
  }

  const minutesFromStart = totalMinutes - startMinutes;
  const pxPerMinute = ROW_HEIGHT_PX / 60;

  return minutesFromStart * pxPerMinute;
}