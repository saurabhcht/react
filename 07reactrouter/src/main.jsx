// import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/Header/Header.jsx'
import App from './App.jsx'
import { BrowserRouter, RouterProvider } from 'react-router-dom'
import Footer from './components/Footer/Footer.jsx'
import Home from './components/Home/Home.jsx'
import { createBrowserRouter } from 'react-router'
// import { About } from './components/About/About.jsx'
import About from './components/About/About.jsx'
import Layout from './layout.jsx'
import React from 'react'
import Contact from './components/Contactus/Contactus.jsx'
import User from './components/User/User.jsx'
import Github, { githubInfoLoader } from './components/Github/Github.jsx'



const router = createBrowserRouter([
  {
    path: '/',
    element : <Layout/>,
    children : [
      {
        path:"",
        element:<Home/>
      },
      {
        path:"about",
        element : <About/>

      },
      {
        path:"contactus",
        element: <Contact/>
      },
      {
        path:"user/:userid",
        element: <User/>
      },
      {
        loader: githubInfoLoader,
        path:"github",
        element: <Github/>

      },
      
    ]
  
  }
])

createRoot(document.getElementById('root')).render(
//   <BrowserRouter>
//     {/* <App /> */}
//     <RouterProvider router={router}/>
//     <Header />
//     <Footer/>
// <Home/>
//   </BrowserRouter>
<React.StrictMode>
  <RouterProvider router={router}/>
</React.StrictMode>
)
