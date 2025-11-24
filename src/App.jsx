
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/home';
import Product from './pages/product';
import About from './pages/about';
import Blog from './pages/blog';
import Contact from './pages/contact';
import Details from './components/Details';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
          
          <Route path='home' element={<Home/>}/>

          
          <Route index element={<Home/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/blog' element={<Blog/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/products/:id' element={<Details/>}/>
        </Route>
      </Routes>
    </div>
  );
};

export default App;