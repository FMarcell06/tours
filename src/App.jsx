import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/Header'
import { Tour } from './components/Tour'
import { Footer } from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='flex flex-col items-center h-[100vh] '>
    <Header/>
    <Tour/>
    <Footer/>
    </div>
  )
}

export default App
