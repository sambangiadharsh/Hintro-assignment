import { useState } from 'react'

export default function ResetBoard({ onReset }) {
  const [open, setOpen] = useState(false)

  const handleConfirm = () => {
    onReset()
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="px-4 py-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-sm font-medium"
      >
        Reset Board
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-semibold text-slate-800 mb-2">Reset Board?</h3>
            <p className="text-slate-600 text-sm mb-4">This will remove all tasks and activity. This cannot be undone.</p>
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50">
                Cancel
              </button>
              <button type="button" onClick={handleConfirm} className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
