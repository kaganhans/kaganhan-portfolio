import { createContext, useContext, useEffect, useMemo, useState } from 'react'


const AppContext = createContext()


export function AppProvider({ children }) {
const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')


useEffect(() => {
const root = window.document.documentElement
if (theme === 'dark') root.classList.add('dark')
else root.classList.remove('dark')
localStorage.setItem('theme', theme)
}, [theme])


useEffect(() => localStorage.setItem('lang', lang), [lang])


const value = useMemo(() => ({ theme, setTheme, lang, setLang }), [theme, lang])
return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}


export const useApp = () => useContext(AppContext)