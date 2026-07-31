

import './App.css'
import Navbar  from './components/Navbar.jsx'
import Content from './pages/Content.jsx'
import Contact from './pages/Contact.jsx'
import { Menu } from './pages/Menu.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { UserProgressProvider } from './store/UserProgress.jsx'
import { CartContextProvider } from './store/CartContext.jsx'
import { AuthContextProvider } from './store/AuthContext.jsx'
import { ProductDetail } from './pages/ProductDetail.jsx'
import Location from './pages/Loaction.jsx'
import { Joinus } from './pages/Joinus.jsx'
import { Signup } from './pages/Signup.jsx'
import { Login } from './pages/Login.jsx'
import { AdminDashboard } from './pages/AdminDashboard.jsx'
import { RequireAdmin } from './components/RequireAdmin.jsx'
function App() {

const router = createBrowserRouter([
  {
    path: '/',
    element: <><Navbar /><Content /></>
  },
  {
    path: '/shop',
    element: <><Navbar /><Menu /></>
  },
  {
    path: '/contact',
    element: <><Navbar /><Contact /></>
  },
  {
    path:'/products/:id',
    element:<><Navbar/><ProductDetail/></>
  },
   {
    path: '/location',
    element: <><Navbar /><Location/></>
  },
    {
    path: '/joinus',
    element: <><Navbar /><Joinus/></>
  },
      {
    path: '/signup',
    element: <><Navbar /><Signup/></>
  },
       {
    path: '/login',
    element: <><Navbar /><Login/></>
  },
  {
    path: '/admin',
    element: <RequireAdmin><AdminDashboard /></RequireAdmin>
  },
])

  return (
    <>
    <AuthContextProvider>
    <UserProgressProvider>
      <CartContextProvider>
    <RouterProvider router={router}/>
    </CartContextProvider>
    </UserProgressProvider>
    </AuthContextProvider>
      
    </>
  )
}

export default App
