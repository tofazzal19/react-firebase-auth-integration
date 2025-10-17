import {  StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/layout/Root';
import Home from './components/Home/Home';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import AuthProvider from './contexts/AuthContext.jsx/AuthProvider';
import Orders from './components/Orders/Orders';
import PrivateRoutes from './Routes/PrivateRoutes';
import Profile from './components/Profile/Profile';
import Dashboard from './components/Dashboard/Dashboard';


 

const router =createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
             {
              index: true,
              Component: Home
             },
             {
               path: 'login',
               Component : Login
             },
             {
              path: 'register',
              Component: Register
             },
             {
              path: 'orders',
              element: <PrivateRoutes>
                <Orders></Orders>
                </PrivateRoutes>
             },
             {
              path: 'profile',
              element: <PrivateRoutes><Profile></Profile></PrivateRoutes>
             },
             {
              path: 'dashboard',
              element: <PrivateRoutes><Dashboard></Dashboard></PrivateRoutes>
             }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
   
      <AuthProvider>
        <RouterProvider router={router}></RouterProvider>
      </AuthProvider>
    
  </StrictMode>,
)
