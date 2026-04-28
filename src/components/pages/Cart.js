function Cart({ cart }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;