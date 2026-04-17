import { mediaApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Copy, Trash2, Upload } from 'lucide-react'
import { useRef } from 'react'

export default function MediaPage() {
  const qc = useQueryClient()
  const { data: images = [], isLoading } = useQuery({ queryKey: ['media'], queryFn: mediaApi.list })
  const fileRef = useRef<HTMLInputElement>(null)

  const uploadMutation = useMutation({
    mutationFn: mediaApi.upload,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['media'] }),
  })

  const deleteMutation = useMutation({
    mutationFn: mediaApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['media'] }),
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) uploadMutation.mutate(file)
  }

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Media Library</h1>
          <p className="text-sm text-zinc-500 mt-0.5">{images.length} file di Cloudinary</p>
        </div>
        <div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          <Button onClick={() => fileRef.current?.click()} loading={uploadMutation.isPending}>
            <Upload size={16} /> Upload Image
          </Button>
        </div>
      </div>

      {isLoading ? (
        <p className="text-zinc-500 text-sm">Loading...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {images.map((img) => (
            <div key={img.public_id} className="group relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 aspect-video">
              <img src={img.secure_url} alt={img.public_id} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => copyUrl(img.secure_url)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  title="Copy URL"
                >
                  <Copy size={14} />
                </button>
                <button
                  onClick={() => { if (confirm('Hapus gambar ini?')) deleteMutation.mutate(img.public_id) }}
                  className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-colors"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 text-xs text-zinc-300 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                {img.public_id.split('/').pop()}
              </div>
            </div>
          ))}
          {!images.length && (
            <div className="col-span-full text-center py-16 text-zinc-500">
              <Upload size={32} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada gambar. Upload sekarang!</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
