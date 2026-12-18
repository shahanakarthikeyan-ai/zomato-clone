import React, { useState } from 'react'
import Home from './Home'
import Footer from './Footer'
import Navbar from './Navbar'
import { Route, Routes } from 'react-router-dom'
import Cart from './Cart'
import LoginPopup from './LoginPopup'
import PlaceOrder from './PlaceOrder'
import MyOrders from './MyOrders'

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
          <Route path='/myorder' element={<MyOrders />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App

