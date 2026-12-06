import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/header'
import Navbar from './components/Navbar'
import Footer from './components/footer'

import Home from './pages/Home'
import Contact from './pages/Contact'
import Students from './pages/Students'
import Courses from './pages/Courses'

import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navbar />

      <Routes>
        <Route path = "/" element={<Home/>} />
        <Route path = "/Students" element={<Students/>} />
        <Route path = "/Courses" element={<Courses/>} />
        <Route path = "/Contact" element = {<Contact/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
