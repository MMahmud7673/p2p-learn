export default function SlotPopover({
  onEdit,
  onDelete
}:{
  onEdit:()=>void
  onDelete:()=>void
}){

  return (
    <div className="absolute z-30 w-60 bg-surface-dark border border-slate-700 p-4 rounded-2xl shadow-2xl">

      <div className="flex justify-between items-center mb-3">

        <span className="text-[10px] font-black bg-primary/20 text-primary px-2 py-0.5 rounded-full uppercase">
          Teaching
        </span>

        <button>
          <span className="material-symbols-outlined text-lg">
            close
          </span>
        </button>

      </div>

      <h3 className="text-sm font-bold mb-1">
        Advanced React Masterclass
      </h3>

      <p className="text-xs text-muted-text mb-4">
        Wednesday 14:00 — 16:00
      </p>

      <div className="flex gap-2">

        <button
          onClick={onEdit}
          className="flex-1 bg-white/10 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">
            edit
          </span>
          Edit
        </button>

        <button
          onClick={onDelete}
          className="flex-1 bg-red-500/10 text-red-400 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">
            delete
          </span>
          Cancel
        </button>

      </div>

    </div>
  )
}