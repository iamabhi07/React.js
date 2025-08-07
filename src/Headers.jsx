import React from 'react'
import { Link } from "react-router-dom";

function Headers() {
    return (
                <div>
                    <header>
                      
                      <h1 className="site-heading text-center text-faded d-none d-lg-block">
                        <span className="site-heading-upper mb-3">TORONI</span>
                        <span className="site-heading-lower">COFFEE SHOP</span>
                      </h1>
                    </header>
            
                    {/* Navigation Start */}

                    <nav className="navbar navbar-expand-lg navbar-dark py-lg-4"id="mainNav">
                      <div className="nav-container">
                        <Link to="/" className="link-nav">HOME</Link>
                        <Link to="/about" className="link-nav">ABOUT</Link>
                        <Link to="/product" className="link-nav">PRODUCT</Link>
                        <Link to="/store" className="link-nav">STORE</Link>                  
                        <Link to="/booktable" className="link-nav">BOOKTABLE</Link>
                      </div>
                    </nav>
                    
                     {/* Navigation End  */}
                </div>
    )
}

export default Headers
