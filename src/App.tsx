import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'

export default function App(){
  return (
    <>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          {/* we’ll add Products, ProductDetails, FAQ, About, Contact, Admin later */}
          <Route path="*" element={<div className="card">Not found.</div>} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}
