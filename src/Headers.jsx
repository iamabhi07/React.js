import React from 'react';
import { Link, useNavigate } from "react-router-dom";

function Headers() {
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const isAdmin = user.role === 'admin';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <div>
            <header>
                <h1 className="site-heading text-center text-faded d-none d-lg-block">
                    <span className="site-heading-upper mb-3">TORONI</span>
                    <span className="site-heading-lower">COFFEE SHOP</span>
                </h1>
            </header>

            {/* Navigation Start */}
            <nav className="navbar navbar-expand-lg navbar-dark py-lg-4" id="mainNav">
                <div className="nav-container">
                    {isLoggedIn && (
                        <>
                            <Link to="/home" className="link-nav">HOME</Link>
                            <Link to="/about" className="link-nav">ABOUT</Link>
                            <Link to="/product" className="link-nav">PRODUCT</Link>
                            <Link to="/store" className="link-nav">STORE</Link>
                            <Link to="/booktable" className="link-nav">BOOKTABLE</Link>
                            {isAdmin && <Link to="/admin" className="link-nav text-warning">ADMIN</Link>}
                            <button 
                                onClick={handleLogout} 
                                className="link-nav bg-transparent border-0 font-weight-bold" 
                                style={{cursor: 'pointer'}}
                            >
                                LOGOUT
                            </button>
                        </>
                    )}
                    {!isLoggedIn && (
                        <>
                            <Link to="/" className="link-nav">LOGIN</Link>
                            <Link to="/register" className="link-nav">REGISTER</Link>
                        </>
                    )}
                </div>
            </nav>
            {/* Navigation End */}
        </div>
    );
}

export default Headers;
