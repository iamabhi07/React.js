import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Headers from './Headers';
import Footer from './Footer';

function Product() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                setProducts(res.data);
            } catch (err) {
                console.error('Error fetching products:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div>
            <Headers />
            
            {loading ? (
                <div className="container text-center my-5 py-5">
                    <div className="spinner-border text-warning" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : products.length > 0 ? (
                products.map((product, index) => (
                    <section key={product.id} className={`page-section ${index % 2 === 0 ? 'my-5' : ''}`}>
                        <div className="container">
                            <div className="product-item">
                                <div className="product-item-title d-flex">
                                    <div className={`bg-faded p-5 d-flex ${index % 2 === 0 ? 'ms-auto' : 'me-auto'} rounded`}>
                                        <h2 className="section-heading mb-0">
                                            <span className="section-heading-upper">{product.sub_heading}</span>
                                            <span className="section-heading-lower">{product.name}</span>
                                        </h2>
                                    </div>
                                </div>
                                <img 
                                    className="product-item-img mx-auto d-flex rounded img-fluid mb-3 mb-lg-0" 
                                    src={product.image_url ? (product.image_url.startsWith('http') ? product.image_url : `/img/${product.image_url}`) : '/img/img4.jpg'} 
                                    alt={product.name} 
                                    onError={(e) => { e.target.src = '/img/img4.jpg'; }}
                                />
                                <div className={`product-item-description d-flex ${index % 2 === 0 ? 'me-auto' : 'ms-auto'}`}>
                                    <div className="bg-faded p-5 rounded">
                                        <p className="mb-0">{product.description}</p>
                                        <h4 className="mt-3 text-brown">Price: ${product.price}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                ))
            ) : (
                <section className="page-section my-5">
                    <div className="container">
                        <div className="product-item">
                            <div className="cta-inner bg-faded text-center rounded p-5">
                                <h2 className="section-heading mb-4">
                                    <span className="section-heading-upper">Visit Our Store</span>
                                    <span className="section-heading-lower">Delicious Offerings Coming Soon</span>
                                </h2>
                                <p className="mb-0">Go to the Admin Panel to add your first coffee or bakery item!</p>
                            </div>
                        </div>
                    </div>
                </section>
            )}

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
}

export default Product;
