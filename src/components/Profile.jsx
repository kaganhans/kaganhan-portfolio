import SectionTitle from './SectionTitle'
import { content } from '../data/data'
import { useApp } from '../state/AppContext'


export default function Profile() {
const { lang } = useApp()
const t = content[lang].profile


return (
<section className="container">
<SectionTitle>{t.title}</SectionTitle>
<div className="grid md:grid-cols-2 gap-10 pt-8">
<div>
<h4 className="text-brand font-semibold mb-4">{t.leftTitle}</h4>
<div className="divide-y divide-black/10 dark:divide-white/10">
{t.facts.map((f, i) => (
<div key={i} className="py-3 grid grid-cols-[160px_1fr] gap-4 text-sm">
<span className="text-ink-soft dark:text-white/70">{f.k}</span>
<span>{f.v}</span>
</div>
))}
</div>
</div>
<div>
<h4 className="text-brand font-semibold mb-4">{t.rightTitle}</h4>
<div className="space-y-4 text-sm text-ink-soft dark:text-white/80 max-w-[520px]">
{t.about.map((p, i) => <p key={i}>{p}</p>)}
</div>
</div>
</div>
</section>
)
}