import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Headers from './Headers';
import Footer from './Footer';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/register', { name, email, password });
            alert('Registration Successful! Please login.');
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="register-page">
            <Headers />
            <section className="section cta my-5">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6 mx-auto">
                            <div className="cta-inner bg-faded text-center rounded p-5">
                                <h2 className="section-heading mb-4">
                                    <span className="section-heading-upper">Join Our Family</span>
                                    <span className="section-heading-lower">Register</span>
                                </h2>

                                {error && <div className="alert alert-danger">{error}</div>}

                                <form onSubmit={handleSubmit} className="text-start">
                                    <div className="mb-3">
                                        <label className="form-label font-weight-bold">Full Name</label>
                                        <input 
                                            type="text" 
                                            className="form-control p-3" 
                                            placeholder="Enter your name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required 
                                        />
                                    </div>
                                    <div className="mb-3">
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
                                    <div className="mb-3">
                                        <label className="form-label font-weight-bold">Password</label>
                                        <input 
                                            type="password" 
                                            className="form-control p-3" 
                                            placeholder="Create a password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required 
                                        />
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label font-weight-bold">Confirm Password</label>
                                        <input 
                                            type="password" 
                                            className="form-control p-3" 
                                            placeholder="Repeat the password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required 
                                        />
                                    </div>
                                    <div className="intro-button mx-auto mt-4 text-center">
                                        <button type="submit" className="btn-xl w-100">Sign Up</button>
                                    </div>
                                </form>

                                <p className="mt-4 mb-0">
                                    Already have an account? <Link to="/" className="text-secondary text-decoration-none"><strong>Login here</strong></Link>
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

export default Register;
