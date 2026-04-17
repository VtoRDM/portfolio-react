import './App.css'
import Header from './components/Header'
import Projects from './components/Projects' // Importamos o novo componente aqui!

function App() {
  return (
    <div>
      <Header />
      <Projects /> {/* Colocamos o componente na tela aqui! */}
    </div>
  )
}

export default App