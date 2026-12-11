
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductDetails = ({ cartItems, setCartItems }) => {

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const params = useParams();

    // FETCH PRODUCT DETAILS
    useEffect(() => {

        setLoading(true);
        setError("");

        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Product not found");
                }
                return response.json();
            })
            .then(data => {
                setProduct(data);
            })
            .catch(error => {
                console.log(error);
                setError("Unable to load product details");
            })
            .finally(() => {
                setLoading(false);
            });

    }, [params.id]);

    // ADD TO CART
    const addToCart = (product) => {

        const existingItem = cartItems.find(
            item => item.id === product.id
        );

        if (existingItem) {

            const updatedCart = cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

            setCartItems(updatedCart);

        } else {

            const productWithQuantity = {
                ...product,
                quantity: 1
            };

            setCartItems([
                ...cartItems,
                productWithQuantity
            ]);

        }

        alert("Product added to cart!");

    };

    return (

        <>

            {loading ? (

                <h2 style={{ textAlign: "center" }}>
                    Loading Product...
                </h2>

            ) : error ? (

                <h2 style={{ textAlign: "center", color: "red" }}>
                    {error}
                </h2>

            ) : product ? (

                <div className="pdetails">

                    <img
                        src={product.image}
                        alt={product.title}
                    />

                    <p className="title">
                        {product.title}
                    </p>

                    <p>
                        {product.description}
                    </p>

                    <p>
                        Price: ${product.price}
                    </p>

                    <p>
                        Rating: {product.rating?.rate}
                    </p>

                    <p>
                        Count: {product.rating?.count}
                    </p>

                    <button onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>

                    <p>
                        <Link to="/">
                            Back to Products
                        </Link>
                    </p>

                </div>

            ) : null}

        </>

    );

};
