import logo from './logo.svg';
import './App.css';
// import { Route, Routes } from 'react-router-dom';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './Home';
import About from './About';
import Product from './Product';
import Store from './Store';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import BookTable from './BookTable';

 
function App() {
  return (
    <div className="App">
        <Routes>
          <Route path="/" element={ <Home/> } /> 
          <Route path="/about" element={ <About/> } />
          <Route path="/product" element={ <Product/> } />
          <Route path="/store" element={ <Store/> } />
          <Route path="/booktable" element={ <BookTable/> } />
        </Routes>
    </div>
  );
}

export default App;

