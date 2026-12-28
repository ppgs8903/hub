import { useState } from 'react'
import { FileLock2 } from 'lucide-react'
import { downloadWithProgress } from '../lib/api'
import { Button } from './ui/button'
import { ConfettiBurst } from './magicui/extra'

// Axios blob download with progress; falls back to a plain link on failure
export function PdfDownload({ label }: { label: string }) {
  const [pct, setPct] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  async function start() {
    setFailed(false)
    setPct(0)
    try {
      await downloadWithProgress('gacco-ga149-questions-answers.pdf', 'gacco-ga149-questions-answers.pdf', setPct)
      setPct(100)
      window.setTimeout(() => setPct(null), 2200)
    } catch {
      setPct(null)
      setFailed(true)
    }
  }
  return (
    <div>
      <ConfettiBurst fire={pct === 100} />
      <Button
        type="button"
        className="h-auto max-w-full rounded-full py-2.5 whitespace-normal"
        onClick={() => void start()}
        disabled={pct !== null && pct < 100}
      >
        <FileLock2 /> {label}
        {pct !== null && pct < 100 ? ` (${pct}%)` : ''}
      </Button>
      {pct !== null && (
        <div
          className="mt-3 h-2 w-64 max-w-full overflow-hidden rounded-full bg-surface"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
      )}
      {failed && (
        <p className="mt-2 text-sm text-slate">
          Download failed —{' '}
          <a
            className="font-medium text-primary underline"
            href="/certfolio/gacco-ga149-questions-answers.pdf"
            download
          >
            use the direct link
          </a>
          .
        </p>
      )}
    </div>
  )
}
