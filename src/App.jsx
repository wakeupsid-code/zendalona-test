import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './components/home'
import Projects from './components/projects'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
                <Route path='/projects' element={<Projects/>}/>
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
