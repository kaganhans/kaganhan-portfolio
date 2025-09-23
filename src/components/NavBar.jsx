import { useApp } from '../state/AppContext.jsx'
import { content } from '../data/data.js'

export default function NavBar() {
  const { theme, setTheme, lang, setLang } = useApp()
  const t = content[lang].nav

  return (
    <header className="border-b border-black/5 dark:border-white/10">
      <div className="container py-5">
        {/* Sol logo  |  Sağ blok */}
        <div className="flex items-start justify-between">
          {/* Logo/İnitial */}
          <div className="h-9 w-9 rounded-full bg-brand/10 grid place-items-center text-brand font-semibold">
            K
          </div>

          {/* Sağ sütun: üstte mod/dil, altında nav */}
          <div className="flex flex-col items-end">
            {/* ÜST SATIR — Switch SOLDA, Metin SAĞDA, sonra | ve dil düğmesi */}
            <div className="flex items-center gap-4 text-xs md:text-sm">
              {/* Switch */}
              <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className={`relative h-6 w-11 rounded-full transition-colors
                  ${theme === 'dark' ? 'bg-brand' : 'bg-gray-300'}`}
                aria-label="theme-toggle"
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full transition-all shadow
                    ${theme === 'dark' ? 'left-6 bg-yellow-400' : 'left-0.5 bg-white'}`}
                />
              </button>

              {/* Metin switch'in SAĞINDA */}
              <span className="uppercase tracking-wide text-ink-soft dark:text-white/70">
                {theme === 'dark' ? t.light : t.dark}
              </span>

              <span className="hidden md:inline text-ink-soft/60">|</span>

              {/* Dil düğmesi – marka moru */}
              <button
                onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
                className="uppercase tracking-wide "
              >

                {lang === 'en' ? (<><span className="text-brand">TÜRKÇE</span>'YE GEÇ</>) : (<>SWITCH TO <span className="text-brand">EN</span></>)}
              </button>
            </div>

            {/* ALT SATIR — mod/dil bloğunun ALTINA, SAĞA hizalı */}
            <nav className="mt-5 flex items-center gap-10">
              <a href="#skills" className="text-ink dark:text-white hover:text-brand">
                {t.skills}
              </a>
              <a href="#projects" className="text-ink dark:text-white hover:text-brand">
                {t.projects}
              </a>
              <button className="btn-outline">{t.hire}</button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
