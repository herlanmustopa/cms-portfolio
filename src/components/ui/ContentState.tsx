import { AlertCircle, LoaderCircle, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-icon"><Icon size={25} strokeWidth={1.5} /></div><h3>{title}</h3><p>{description}</p>{action}</div>
}

export function QueryNotice({ error, retry }: { error: boolean; retry: () => void }) {
  if (!error) return null
  return <div className="query-notice" role="alert"><AlertCircle size={15} /><span>Konten belum dapat dimuat. Periksa koneksi lalu coba lagi.</span><button className="ml-auto underline underline-offset-4" onClick={retry}>Coba lagi</button></div>
}

export function LoadingState() {
  return <div className="flex items-center justify-center gap-2 py-20 text-xs text-subtle" role="status"><LoaderCircle size={17} className="animate-spin" />Memuat konten…</div>
}

export function SaveFeedback({ error, success }: { error: boolean; success?: boolean }) {
  if (!error && !success) return null
  return <p role={error ? 'alert' : 'status'} className={`save-feedback${error ? ' error' : ''}`}>{error ? 'Perubahan belum tersimpan. Silakan coba lagi.' : 'Perubahan berhasil disimpan.'}</p>
}
