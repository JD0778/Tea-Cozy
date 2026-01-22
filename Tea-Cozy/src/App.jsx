import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TeaOfTheMonth from './components/TeaOfTheMonth.jsx'
import Locations from './components/Locations.jsx'
import Home from './components/Home.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Footer from './components/Footer.jsx'


function App() {

  return (
    <>
      
      <BrowserRouter>
        <Navbar/>

        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/locations' element={<Locations/>}/>
          <Route path='/tea-of-the-month' element={<TeaOfTheMonth/>}/>
          <Route path='/hero' element={<Hero/>}/>
        </Routes>

        <Footer/>
      </BrowserRouter>    </>
  )
}

export default App
