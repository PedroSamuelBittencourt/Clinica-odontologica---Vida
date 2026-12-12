import { Star } from 'lucide-react'
export default function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return <span className="flex gap-0.5 text-[#C58B2B]" aria-hidden>{[0,1,2,3,4].map(i => <Star key={i} className={`${className} fill-current`} />)}</span>
}
