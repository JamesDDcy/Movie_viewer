import { Routes, Route } from 'react-router-dom'
import { MovieProvider } from './context/MovieContext'
import './css/App.css'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import NavBar from './components/NavBar'

function App() {
  return (
    <MovieProvider>
      <NavBar></NavBar>
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/favorites' element={<Favorites></Favorites>}></Route>
        </Routes>
      </main>
    </MovieProvider>
  )
}


export default App
