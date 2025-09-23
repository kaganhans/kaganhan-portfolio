import { assets, content } from '../data/data'
import { useApp } from '../state/AppContext'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { postHireMe } from '../services/api'


export default function Hero() {
const { lang } = useApp()
const t = content[lang].hero


async function handleHire() {
try {
const data = await postHireMe({ name: 'Kağanhan', email: 'kagansoyalic1@gmail.com' })
toast.success('Request sent: ' + (data?.id || 'ok'))
} catch (e) {
toast.info('Talebiniz alındı, teşekkür ederiz.')
}
}


return (
<section className="container grid grid-cols-1 md:grid-cols-2 gap-10 py-10 md:py-16 items-center">
<div>
<a className="link inline-block mb-6" href="#">{t.badge}</a>
<h1 className="text-5xl md:text-[56px] leading-tight font-extrabold tracking-tight text-ink dark:text-white">
{t.title1}<br />{t.title2}
</h1>
<p className="mt-6 text-ink-soft dark:text-white/80 max-w-[560px]">
{t.desc}
</p>
<div className="mt-7 flex flex-wrap gap-3">
<button className="btn-primary" onClick={handleHire}>{t.ctas.hire}</button>
 <a className="btn-outline flex items-center gap-2" href="#" aria-label="Github">
  <img src={assets.github} alt="Github" className="h-4 w-4" />
   {t.ctas.github}
 </a>
 <a className="btn-outline flex items-center gap-2" href="#" aria-label="Linkedin">
   <img src={assets.linkedin} alt="Linkedin" className="h-4 w-4" />
   {t.ctas.linkedin}
 </a>
</div>
</div>
<div className="md:justify-self-end">
<img src={assets.hero} alt="hero" className="w-full max-w-[520px] rounded-2xl shadow-hero" />
</div>
<ToastContainer position="bottom-right" />
</section>
)
}