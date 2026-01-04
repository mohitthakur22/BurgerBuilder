import React, { useState, createContext, lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar'
import LoadingSpinner from './components/LoadingSpinner';

const BurgerBuilder = lazy(() => import('./components/BurgerBuilder'));
const SignIn = lazy(() => import('./components/SignIn'));
const FinalizeBurger = lazy(() => import('./components/finalizeBurger'));
const Orders = lazy(() => import('./components/Orders'));

export const DataContext = createContext();

function App() {
  const [data, setData] = useState(null)
  // const [totalPrice, setTotalPrice] = useState(null)
  // const [orders, setOrders] = useState(null)
  // const [counts, setCounts] = useState(0)
  // const [bacons, setBacons] = useState(0)
  // const [cheese, setCheese] = useState(0)
  // const [meat, setMeat] = useState(0)

  return (
    <div>
      <DataContext.Provider value={{ data, setData }}>
        <BrowserRouter>
          <Navbar />
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route exact path='/' element={<BurgerBuilder />} />
              <Route exact path='/signIn' element={<SignIn />} />
              <Route exact path='/finalizeBurger' element={<FinalizeBurger />} />
              <Route exact path='/orders' element={<Orders />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </DataContext.Provider>
    </div>
  )
}

export default App