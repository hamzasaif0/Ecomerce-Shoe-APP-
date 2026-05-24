import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// import {
//   createBrowserRouter,
//   RouterProvider,
// } from "react-router-dom";

// import Navbar from './components/Navbar.jsx'
// import Content from './components/Content.jsx'
// import Contact from './components/Contact.jsx'
// import { Menu } from './components/Menu.jsx'

import { CartContextProvider } from './store/CartContext.jsx'
import { UserProgressProvider } from './store/UserProgress.jsx'
import App from './App.jsx';

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <><Navbar /><Content /></>
//   },
//   {
//     path: '/menu',
//     element: <><Navbar /><Menu /></>
//   },
//   {
//     path: '/contact',
//     element: <><Navbar /><Contact /></>
//   }
// ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <UserProgressProvider>
    <CartContextProvider>
     
       <App/>
     
    </CartContextProvider>
     </UserProgressProvider>
  </StrictMode>
)
