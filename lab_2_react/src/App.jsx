import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="cv">
      <Header
        name="Yaroslav Rychak"
        profession="Студент / Початківець у веброзробці"
        email="Jirychak@gmail.com"
      />
      <main>
        <About />
        <Experience />
        <Education />
        <Skills />
      </main>
      <Footer name="Yaroslav Rychak" />
    </div>
  )
}

export default App
