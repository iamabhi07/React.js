import logo from './logo.svg';
import './App.css';
// import { Route, Routes } from 'react-router-dom';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from './Home';
import About from './About';
import Product from './Product';
import Store from './Store';
import Login from './Login';
import Register from './Register';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import BookTable from './BookTable';
import PrivateRoute from './PrivateRoute';
import AdminPanel from './AdminPanel';


function App() {
  return (
    <div className="App">
        <Routes>
          <Route path="/" element={ <Login/> } /> 
          <Route path="/register" element={ <Register/> } /> 
          
          {/* Protected Routes */}
          <Route path="/home" element={ <PrivateRoute><Home/></PrivateRoute> } /> 
          <Route path="/about" element={ <PrivateRoute><About/></PrivateRoute> } />
          <Route path="/product" element={ <PrivateRoute><Product/></PrivateRoute> } />
          <Route path="/store" element={ <PrivateRoute><Store/></PrivateRoute> } />
          <Route path="/booktable" element={ <PrivateRoute><BookTable/></PrivateRoute> } />
          <Route path="/admin" element={ <PrivateRoute><AdminPanel/></PrivateRoute> } />
        </Routes>
    </div>
  );
}

export default App;

