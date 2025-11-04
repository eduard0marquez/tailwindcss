import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Footer, Home, Menu, PruebaTailwind } from './components'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Menu/>
      <Home/>
      <Footer/>
      <div>
        
      </div>
    </>
  );
}

export default App
