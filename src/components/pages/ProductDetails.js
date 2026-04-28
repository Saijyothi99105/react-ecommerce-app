import { useLocation } from "react-router-dom";

function ProductDetails() {
  const location = useLocation();
  const product = location.state;

  return (
    <>
        <div style={{ padding: "20px" }}>
        <h2>{product.title}</h2>
        <img src={product.image} width="200" />
        <p>Price: ${product.price}</p>
        <p>{product.description}</p>
        </div>
    </>
  );
}

export default ProductDetails;