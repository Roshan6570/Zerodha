import React from 'react';
import ReactDOM from 'react-dom/client';
import{BrowserRouter,Routes,Route} from 'react-router-dom';

import './index.css';
import HomePage from './landing_page/home/Homepage';
import Signup from "./landing_page/Signup/Signup";
import Login from './landing_page/Signup/Login';
import Aboutpage from './landing_page/About/Aboutpage';
import Productpage from './landing_page/products/Productpage';
import Pricingpage from './landing_page/pricing/PricingPage';
import Supportpage from './landing_page/support/SupportPage';
import NotFound from './NotFound';
import Navbar from './Navbar';
import Footer from './Footer';


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
<BrowserRouter>
<Navbar/>
<Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path='/login' element={<Login/>}/>
  <Route path="/signup" element={<Signup/>}/>
  <Route path="/about" element={<Aboutpage/>}/>
  <Route path="/product" element={<Productpage/>}/>
  <Route path="/pricing" element={<Pricingpage/>}/>
  <Route path="/support" element={<Supportpage/>}/>
  <Route path="/*" element={<NotFound/>}/>
</Routes>
<Footer/>
</BrowserRouter>
);



