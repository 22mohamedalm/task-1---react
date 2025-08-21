import React from 'react'
import {createBrowserRouter} from 'react-router-dom'
import { RouterProvider } from 'react-router-dom';
import Layout from './Layout/Layout'
import Home from './Home/Home';
import About from './About/About';
import Contact from './Contact/Contact';
import Portfolio from './Portfolio/Portfolio';
import NotFound from './NotFound/NotFound';


const routers = createBrowserRouter([
  {path : '/' , element : <Layout/> , children : [
    {index : true , element : <Home />} ,
    {path :'/about' , element : <About />} , 
    {path : '/contact' , element : <Contact /> },
    {path : '/portfolio' , element : <Portfolio />} ,
    {path : '*' , element : <NotFound />}
  ]}
])


export default function App() {
  return <>
  <RouterProvider router={routers}></RouterProvider>
  </>
}
