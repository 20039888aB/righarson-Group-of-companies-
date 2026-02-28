import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CompanyDetail from './pages/CompanyDetail'
import CategoryDetail from './pages/CategoryDetail'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company/:slug" element={<CompanyDetail />} />
            <Route path="/category/:slug" element={<CategoryDetail />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  )
}

export default App

