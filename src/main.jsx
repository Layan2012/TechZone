import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
import Navbar from './Navbar'
import Home from './Home'
import Products from './Products'
import Footer from './Footer'
import About from './About'
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Navbar/>
  <Home/>
  <About/>
  <Products/>
  <Footer/>
  </StrictMode>,
)
