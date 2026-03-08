export default function DayHeaders() {
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  return (
    <div className="grid grid-cols-[80px_repeat(7,1fr)] border-b border-surface-dark">

      <div />

      {days.map((d,i)=>(
        <div
          key={i}
          className="p-4 text-center border-l border-surface-dark"
        >
          <p className="text-[10px] font-bold text-muted-text uppercase">
            {d}
          </p>

          <p className="text-lg font-extrabold">{11+i}</p>
        </div>
      ))}

    </div>
  );
}