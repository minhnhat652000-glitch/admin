import type { Props } from "../card/card"
export default function Button({ label, className, handleSubmit, loading, idButton }: Props) {
  return (
    <button id={idButton}  type="submit" disabled={loading} className={`${className} ${loading && 'opacity-50'}`} onSubmit={handleSubmit}>
      {loading && <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />}
      {label}
    </button>
  )
}
