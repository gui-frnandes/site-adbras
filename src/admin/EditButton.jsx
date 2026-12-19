import { useContext } from 'react'
import { EditContext } from './EditContext'

export default function EditButton({ id }) {
  const open = useContext(EditContext)
  if (!open) return null
  return (
    <button type="button" onClick={() => open(id)} className="absolute right-4 top-4 z-40 rounded-full bg-accent-400 px-4 py-2 text-sm font-bold text-brand-900 shadow-lg hover:bg-accent-500">
      ✏️ Editar
    </button>
  )
}
