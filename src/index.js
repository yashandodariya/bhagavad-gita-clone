import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Layout from './Layout';
import Home from './pages/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Quotes from './pages/Quotes';
import About from './pages/About';
import Donate from './pages/Donate';
import Chapteres from './pages/Chapteres';
import Verses from './pages/Verses';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <>
 
    <BrowserRouter>
    <Routes>
      <Route  path="/" element={<Layout/>}>
        <Route index element={<Home/>}></Route>
        <Route path="/quotes" element={<Quotes/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/donate' element={<Donate/>}></Route> 
        <Route path='/gita/chapter/:id' element={<Chapteres/>}></Route> 
        <Route path='/chapter/:chapterId/verse/:verseId' element={<Verses/>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  </>    
    

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
