import Home from './components/home'
import Details from './components/details'
import Favorite from './components/favorite'
import Info from './components/info'
import Original from './components/original'
import { BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom';
import './App.css'

function App() {
  return (
    <>
    <main>
      <Router>
        <section className='main-content'>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details" element={<Details />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/info" element={<Info />} />
          <Route path="/original" element={<Original />} />
        </Routes>
        </section>
        <nav className="main-menu">
          <Link to="/">Home</Link>
          <Link to="/info">Info</Link>
          <Link to="/original">Original</Link>
          <Link to="/favorite">Fav</Link>
          <Link to="/details">Detail</Link>
        </nav>
      </Router>
    </main>
    </>
  )
}
export default App
