import { assets, content } from '../data/data'
import { useApp } from '../state/AppContext'


export default function Footer() {
const { lang } = useApp()
const t = content[lang].footer


return (
<footer className="mt-20 border-t border-black/5 dark:border-white/10">
<div className="container py-14 grid md:grid-cols-2 gap-6 items-center">
<div>
<h3 className="text-[28px] font-semibold leading-snug max-w-[460px]">
{t.lead}
</h3>
<a href={`mailto:${t.email}`} className="mt-5 inline-block link">👉 {t.email}</a>
</div>
<div className="md:justify-self-end flex items-center gap-6 text-sm">
<a className="link" href="#">{t.right.blog}</a>
<a className="link" href="#">{t.right.github}</a>
<a className="link" href="#">{t.right.linkedin}</a>
</div>
</div>
</footer>
)
}