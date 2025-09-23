import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Profile from './components/Profile'
import Projects from './components/Projects'
import Footer from './components/Footer'


export default function App() {
return (
<div className="min-h-full">
<NavBar />
<main>
<Hero />
<Skills />
<Profile />
<Projects />
</main>
<Footer />
</div>
)
}