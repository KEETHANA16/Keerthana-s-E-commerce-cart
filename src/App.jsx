
import { useState, useEffect } from 'react';
import './App.css';

import {
    BrowserRouter,
    Link,
    Route,
    Routes
} from 'react-router-dom';

import { ProductListing } from './components/ProductListing';
import { ProductDetails } from './components/ProductDetails';
import { Cart } from './components/Cart';

function App() {

    const [categories, setCategories] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/categories')
            .then(response => response.json())
            .then(data => setCategories(data))
            .catch(error => console.log(error));
    }, []);

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <BrowserRouter>

            {/* HEADER */}
            <header className="main-header">

                <div className="brand">
                    <h1>KEERTHANA STORE</h1>
                    <p>EVERYTHING YOU LOVE, IN ONE PLACE</p>
                </div>

                <Link to="/cart" className="cart-link">
                    🛒 CART
                    <span className="cart-count">
                        {cartCount}
                    </span>
                </Link>

            </header>

            {/* NAVIGATION */}
            <nav className="main-nav">

                <Link to="/">HOME</Link>
                <Link to="/">ALL PRODUCTS</Link>
                <Link to="/cart">MY CART</Link>

            </nav>

            {/* CATEGORIES */}
            <section className="category-section">

                <div className="category-container">

                    {categories.map(category => (
                        <Link
                            key={category}
                            to={`/categories/${encodeURIComponent(category)}`}
                            className="category-box"
                        >
                            <span className="category-name">
                                {category.toUpperCase()}
                            </span>

                            <small>
                                EXPLORE COLLECTION →
                            </small>
                        </Link>
                    ))}

                </div>

            </section>

            {/* MAIN CONTENT */}
            <main id="main">

                <Routes>

                    <Route
                        path="/"
                        element={<ProductListing />}
                    />

                    <Route
                        path="/categories/:category"
                        element={<ProductListing />}
                    />

                    <Route
                        path="/product/:id"
                        element={
                            <ProductDetails
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        }
                    />

                    <Route
                        path="/cart"
                        element={
                            <Cart
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        }
                    />

                    <Route
                        path="*"
                        element={<h2>404 - Page Not Found</h2>}
                    />

                </Routes>

            </main>

            {/* FOOTER */}
            <footer>
                <h3>KEERTHANA STORE</h3>

                <p>SHOP SMART. SHOP HAPPY.</p>

                <p>
                    © 2026 KEERTHANA STORE | ALL RIGHTS RESERVED
                </p>
            </footer>

        </BrowserRouter>
    );
}

export default App;
