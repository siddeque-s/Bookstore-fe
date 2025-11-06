
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import AllBooks from './pages/AllBooks'
import Careeres from './pages/Careeres'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Auth from './pages/Auth'
import PNF from './pages/PNF'

function App() {
 

  return (
    <>
     {/* <h1 className='text-center text-9xl text-red-500 font-bold bg-blue-300 p-50 hover:bg-green-600 hover:text-4xl'>Hi Nice to meet you</h1> */}

<Header/>

<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/allBooks' element={<AllBooks/>} />
  <Route path='/careers' element={<Careeres/>} />
  <Route path='/contact' element={<Contact/>}/>
  <Route path='/profile' element={<Profile/>}/>
  <Route path='/login' element={<Auth/>}/>
  <Route path='/register' element={<Auth/>}/>



  <Route path='*' element={<PNF/>}/>
</Routes>

<Footer/>

    </>
  )
}

export default App
