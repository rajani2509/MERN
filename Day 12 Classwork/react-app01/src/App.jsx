import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Person from './person'
import Header from './Header'
import Footer from './Footer'


function App() {

  return (
    <>
      <Header/>
      <h1>Hello from React</h1>
      <Person/>
      <Footer/>
    </>
  )
}

export default App
