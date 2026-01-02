import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Routes , Route  } from 'react-router-dom'
import Home from './pages/Home/Home'
import Coin from './pages/Coin/Coin'
import Footer from './components/footer/footer'
import Blogs from './pages/Blogs/blogs'
import Pricing from './pages/Pricing/Pricing'
import Feature from './pages/Feature/Feature'

function App() {
  return (
    <div className='app'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
          <Route path="/feature" element={<Feature />} />
        <Route path="/blogs" element={<Blogs />} />
       
        <Route path='/coin/:coinId' element={<Coin />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
