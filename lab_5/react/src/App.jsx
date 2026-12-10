import { useEffect, useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Footer from './components/Footer'
import Reviews from './components/Reviews'
import ContactForm from './components/ContactForm'

function App() {
  const [theme, setTheme] = useState(() => {
    const hour = new Date().getHours()
    return hour >= 7 && hour < 21 ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('lab4_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className={theme === 'dark'
      ? 'min-h-screen bg-slate-950 px-4 py-8 font-sans text-slate-100 sm:px-6'
      : 'min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-blue-100 px-4 py-8 font-sans text-slate-800 sm:px-6'}>
      <div className="mx-auto mb-4 max-w-5xl text-right">
        <span className="inline-block rounded-full bg-indigo-700 px-4 py-2 text-sm font-bold text-white shadow">
          Лабораторна №5 · Варіант 22
        </span>
      </div>
      <div className={theme === 'dark'
        ? 'mx-auto max-w-5xl rounded-3xl border border-slate-700 bg-slate-900 p-5 shadow-2xl sm:p-8'
        : 'mx-auto max-w-5xl rounded-3xl border border-white/80 bg-white/90 p-5 shadow-2xl sm:p-8'}>
      <Header
        name="Yaroslav Rychak"
        profession="Студент / Початківець у веброзробці"
        email="Jirychak@gmail.com"
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      <main className="mt-8 grid gap-5 md:grid-cols-2">
        <About />
        <Experience />
        <Education />
        <Skills />
        <Reviews theme={theme} />
      </main>
      <Footer name="Yaroslav Rychak" />
      </div>
      <ContactForm />
    </div>
  )
}

export default App
