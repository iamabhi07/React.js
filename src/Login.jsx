import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Headers from './Headers';
import Footer from './Footer';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/login', { email, password });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            navigate('/home');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="login-page">
            <Headers />
            <section className="section cta my-5">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6 mx-auto">
                            <div className="cta-inner bg-faded text-center rounded p-5">
                                <h2 className="section-heading mb-4">
                                    <span className="section-heading-upper">Welcome Back</span>
                                    <span className="section-heading-lower">Login</span>
                                </h2>
                                
                                {error && <div className="alert alert-danger">{error}</div>}
                                
                                <form onSubmit={handleSubmit} className="text-start">
                                    <div className="mb-4">
                                        <label className="form-label font-weight-bold">Email Address</label>
                                        <input 
                                            type="email" 
                                            className="form-control p-3" 
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required 
                                        />
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label font-weight-bold">Password</label>
                                        <input 
                                            type="password" 
                                            className="form-control p-3" 
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required 
                                        />
                                    </div>
                                    <div className="intro-button mx-auto mt-4 text-center">
                                        <button type="submit" className="btn-xl w-100">Sign In</button>
                                    </div>
                                </form>
                                
                                <p className="mt-4 mb-0">
                                    Don't have an account? <Link to="/register" className="text-secondary text-decoration-none"><strong>Register here</strong></Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <Footer 
                aboutText="Fresh beans. Cozy vibes. Toroni is your coffee destination."
                locationName="Ahmedabad, India"
                phone="+1 234 567 890"
                email="info@toronicoffee.com"
                brandName="Toroni Coffee"
                year={2026}
            />
        </div>
    );
};

export default Login;
