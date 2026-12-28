import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'
import Footer from './components/Footer/Footer'
import VaraIntro from './components/VaraIntro/VaraIntro'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'


const App = () => {
  return (
    <>
    <VaraIntro>
    
    <Navbar/>
    <ScrollToTop/>
  
    <main>
      <Routes>
        <Route path='/' element={<Home/>}/>
      </Routes>
      <WhatsAppButton/>
    </main>
   
    <Footer/>
    </VaraIntro>
    
    </>
  )
}

export default App