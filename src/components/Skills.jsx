import SectionTitle from './SectionTitle'
import { content } from '../data/data'
import { useApp } from '../state/AppContext'


export default function Skills() {
const { lang } = useApp()
const t = content[lang].skills
return (
<section id="skills" className="container">
<SectionTitle>{t.title}</SectionTitle>
<div className="grid md:grid-cols-3 gap-8 pt-8">
{t.items.map((s) => (
<div key={s.title} className="space-y-3 pr-6">
<h3 className="text-xl font-semibold text-brand">{s.title}</h3>
<p className="text-sm text-ink-soft dark:text-white/70">{s.desc}</p>
</div>
))}
</div>
</section>
)
}