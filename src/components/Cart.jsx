
export function Cart({ cartItems, setCartItems }) {

    // REMOVE PRODUCT
    function removeItem(id) {
        setCartItems(
            cartItems.filter(item => item.id !== id)
        );
    }

    // INCREASE QUANTITY
    function increaseQuantity(id) {
        setCartItems(
            cartItems.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    // DECREASE QUANTITY
    function decreaseQuantity(id) {
        setCartItems(
            cartItems.map(item =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    }

    // TOTAL PRICE
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="cart">

            <h2>Shopping Cart</h2>

            {cartItems.length === 0 ? (

                <h3>Your Cart is Empty!</h3>

            ) : (

                <>

                    {cartItems.map(item => (

                        <div className="cart-item" key={item.id}>

                            <img
                                src={item.image}
                                alt={item.title}
                            />

                            <div>

                                <h3>{item.title}</h3>

                                <p>Price: ${item.price}</p>

                                <p>Quantity: {item.quantity}</p>

                                <button onClick={() => decreaseQuantity(item.id)}>
                                    -
                                </button>

                                <button onClick={() => increaseQuantity(item.id)}>
                                    +
                                </button>

                                <button onClick={() => removeItem(item.id)}>
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                    <h2>Total: ${total.toFixed(2)}</h2>

                </>

            )}

        </div>
    );
}
