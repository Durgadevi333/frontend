import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(

    <BrowserRouter>
    <App />
    </BrowserRouter>

);
/*<BrowserRouter> gives your whole app routing power
Without it, <Route> and <Link> will NOT work
This is the first step for navigation  */


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

