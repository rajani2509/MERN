import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Counter from './components/Counter'
import Login from './components/Login'
import Header from './components/Header'
import Footer from './components/Footer'
import CounteryList from './components/CountryList'
import BookCard from './components/BookCard'
import BookList from './components/BookList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <h1>Hello</h1>
      <Counter/>
      <hr />
      <Login/>
      <hr />
      <CounteryList/>
      <hr />
      <BookList/>
      <Footer/>
    </>
  )
}

export default App
