import { mediaApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { EmptyState, LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { PageHeader } from '@/components/ui/PageHeader'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Copy, Image, Search, Trash2, Upload } from 'lucide-react'
import { useRef, useState } from 'react'

export default function MediaPage() {
  const qc = useQueryClient()
  const query = useQuery({ queryKey: ['media'], queryFn: mediaApi.list })
  const images = query.data ?? []
  const fileRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState('')
  const [message, setMessage] = useState('')
  const uploadMutation = useMutation({
    mutationFn: mediaApi.upload,
    onSuccess: () => { void qc.invalidateQueries({ queryKey: ['media'] }); if (fileRef.current) fileRef.current.value = '' },
  })
  const deleteMutation = useMutation({ mutationFn: mediaApi.remove, onSuccess: () => qc.invalidateQueries({ queryKey: ['media'] }) })
  const upload = (file?: File) => {
    if (!file || uploadMutation.isPending) return
    setMessage('')
    if (!file.type.startsWith('image/')) { setMessage('Pilih file gambar untuk diunggah.'); return }
    uploadMutation.mutate(file)
  }
  const copyUrl = async (url: string) => {
    try { await navigator.clipboard.writeText(url); setCopied(url); setMessage('URL gambar berhasil disalin.') }
    catch { setMessage('URL tidak dapat disalin. Periksa izin clipboard browser.') }
  }
  const filtered = images.filter(image => image.public_id.toLowerCase().includes(search.toLowerCase()))
  return <div>
    <PageHeader title="Media Library" description="A home for the visuals that tell your story." action={<Button onClick={() => fileRef.current?.click()} loading={uploadMutation.isPending}><Upload size={14} />Upload Image</Button>} />
    <QueryNotice error={query.isError} retry={() => { void query.refetch() }} />
    <input ref={fileRef} type="file" accept="image/*" aria-label="Choose image to upload" className="hidden" onChange={event => upload(event.target.files?.[0])} />
    <button type="button" className={`media-dropzone${dragging ? ' dragging' : ''}`} disabled={uploadMutation.isPending} onClick={() => fileRef.current?.click()}
      onDragOver={event => { event.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)}
      onDrop={event => { event.preventDefault(); setDragging(false); upload(event.dataTransfer.files[0]) }}>
      <span className="empty-icon !mb-4 !bg-white"><Upload size={23} strokeWidth={1.5} /></span>
      <span className="text-sm font-semibold text-ink">{uploadMutation.isPending ? 'Uploading your image…' : 'Drop an image here, or browse files'}</span>
      <span className="text-xs text-subtle mt-2">Your images, ready for your portfolio.</span>
    </button>
    <SaveFeedback error={uploadMutation.isError || deleteMutation.isError} />
    {message && <p role="status" className="save-feedback">{message}</p>}
    <div className="flex items-center justify-between mb-5 gap-4 flex-wrap"><h2 className="text-sm font-semibold">All media <span className="ml-2 ui-badge">{images.length}</span></h2><label className="search-input"><Search size={15} /><input aria-label="Search media" placeholder="Search images…" value={search} onChange={event => setSearch(event.target.value)} /></label></div>
    {query.isLoading ? <LoadingState /> : !query.isError && filtered.length ? <div className="media-grid">
      {filtered.map(image => <article key={image.public_id} className="media-card">
        <img src={image.secure_url} alt={image.public_id.split('/').pop()} loading="lazy" />
        <div className="media-caption"><div className="flex-1 min-w-0"><p className="text-[11px] text-ink-soft truncate">{image.public_id.split('/').pop()}</p><p className="text-[9px] uppercase text-subtle mt-1">{image.format}</p></div>
          <Button variant="ghost" size="sm" aria-label={`Copy URL for ${image.public_id}`} onClick={() => { void copyUrl(image.secure_url) }}>{copied === image.secure_url ? <Check size={14} /> : <Copy size={14} />}</Button>
          <Button variant="ghost" size="sm" aria-label={`Delete ${image.public_id}`} disabled={deleteMutation.isPending} onClick={() => { if (confirm('Hapus gambar ini?')) deleteMutation.mutate(image.public_id) }}><Trash2 size={14} /></Button>
        </div>
      </article>)}
    </div> : !query.isError && <div className="ui-card"><EmptyState icon={Image} title={search ? 'No images found.' : 'A blank canvas, for now.'} description={search ? 'Try another filename to find your image.' : 'Upload project screenshots, portraits, and the details that make your portfolio yours.'} /></div>}
  </div>
}
