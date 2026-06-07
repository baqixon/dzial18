import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import './App.css'

//komponenty
import Counter from './liczebnik'
import Card from './card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>------zad2------
    <Counter/>
    -----------zad3----------
    <Card/>
    </>
  )
}

export default App
