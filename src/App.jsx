import { Routes, Route } from 'react-router-dom'
import Home from './page/Home'
import Menu from './page/Menu'
import About from './page/About'
import Contact from './page/Contect'

import Header from './components/Header'
import Footer from './components/Footer';
import SearchResults from './page/SearchResults'

const App = () => {
 return (
    <div className="flex flex-col min-h-screen">
      <Header/>
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/menu" element={<Menu/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/search" element={<SearchResults/>} />
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App