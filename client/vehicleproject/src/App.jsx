import './App.css'
import './bootstrap.min.css'
import Header from './pages/Header'
import Footer from './pages/Footer'
import {Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import Customers from './components/Customers'
import Service from './components/Service'
import { ToastContainer } from 'react-toastify'

function App() {
  
  return (
    <>
        <Header/>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='customer' element={<Customers/>}/>
            <Route path='service/:id' element={<Service/>}/>
          </Routes>
        <Footer/>
        <ToastContainer/>
    </>
  )
}

export default App
