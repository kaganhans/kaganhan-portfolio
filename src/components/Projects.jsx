import SectionTitle from './SectionTitle'
import { assets, content } from '../data/data'
import { useApp } from '../state/AppContext'


const imgMap = { p1: assets.p1, p2: assets.p2, p3: assets.p3 }


export default function Projects() {
const { lang } = useApp()
const t = content[lang].projects


return (
<section id="projects" className="container">
<SectionTitle>{t.title}</SectionTitle>
<div className="grid md:grid-cols-3 gap-8 pt-8">
{t.list.map((p) => (
<article key={p.title} className="rounded-2xl border border-black/5 dark:border-white/10 p-5 flex flex-col">
<img src={imgMap[p.img]} alt={p.title} className="rounded-xl mb-4" />
<a href="#" className="text-lg font-semibold text-brand hover:underline">{p.title}</a>
<p className="mt-3 text-sm text-ink-soft dark:text-white/80 leading-relaxed line-clamp-[9]">{p.desc}</p>
<div className="mt-4 flex flex-wrap gap-2">
{p.tags.map((t) => <span key={t} className="badge">{t}</span>)}
</div>
<div className="mt-5 flex items-center justify-between text-sm">
  <a className="link font-medium" href={p.links.github} target="_blank" rel="noreferrer">Github</a>
  <a className="link font-medium" href={p.links.site}   target="_blank" rel="noreferrer">View Site</a>
</div>


</article>
))}
</div>
</section>
)
}