import { timeToPosition, durationToHeight } from "@/lib/calendar/position";

export default function SlotEvent({
  title,
  type,
  start,
  end,
  day
}:{
  title:string
  type:"teaching"|"learning"
  start:string
  end:string
  day:number
}){

  const top = timeToPosition(start)
  const height = durationToHeight(start,end)

  const color =
    type === "teaching"
      ? "bg-primary text-white"
      : "bg-purple-600/30 border border-purple-500/40"

  return (
    <div
      style={{
        top,
        height,
        gridColumn: day + 1
      }}
      className={`absolute left-1 right-1 ${color} rounded-xl p-3 cursor-pointer group`}
    >

      <h4 className="text-xs font-bold">
        {title}
      </h4>

      <p className="text-[10px] opacity-70">
        {start} — {end}
      </p>

    </div>
  )
}