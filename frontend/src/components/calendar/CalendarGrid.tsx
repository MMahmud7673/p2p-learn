import SlotEvent from "./SlotEvent"
import DayHeaders from "./DayHeaders"
import TimeColumn from "./TimeColumn"

const MOCK_SLOTS = [
  {
    id:"1",
    title:"Advanced React Masterclass",
    type:"teaching",
    start:"14:00",
    end:"16:00",
    day:2
  },
  {
    id:"2",
    title:"Russian Practice",
    type:"learning",
    start:"10:00",
    end:"11:00",
    day:3
  }
]

export default function CalendarGrid(){

  return (
    <div className="bg-card-dark border border-surface-dark rounded-2xl overflow-hidden">

      <DayHeaders/>

      <div className="relative grid grid-cols-[80px_1fr] h-[600px]">

        <TimeColumn/>

        <div className="grid grid-cols-7 relative">

          {MOCK_SLOTS.map(slot=>(
            <SlotEvent key={slot.id} {...slot}/>
          ))}

        </div>

      </div>

    </div>
  )
}