import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './component/pages/Register'
import Login from './component/pages/Login'
import Home from './component/pages/Home'
import RootLayout from './component/common/RootLayout'
import TextConverter from './component/pages/TextConverter'
import DailyTask from './component/pages/DailyTask'
import ContactUs from './component/pages/ContactUs'
import About from './component/pages/About'
import Note from './component/pages/Note'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />} >
            <Route path='/home' element={<Home />} />
            <Route path='/text' element={<TextConverter />} />
            <Route path='/daily' element={<DailyTask />} />
            <Route path='/notes' element={<Note />} />
            <Route path='/contactus' element={<ContactUs />} />
            <Route path='/about' element={<About/>} />
          </Route>
          <Route path='/login' element={<Login />} />
          <Route path='/' element={<Register />} />
        </Routes>
      </BrowserRouter>

    </>

  )
}

export default App
