import { Link } from "react-router-dom";

function Header({ cartCount }) {
  return (
    <div className="header_container">
      <h2>My Store</h2>
      <div>
        <Link to="/" style={{ color: "white", marginRight: "20px" }}>
          Home
        </Link>

        <Link to="/cart" style={{ color: "white" }}>
          Cart ({cartCount})
        </Link>
      </div>
    </div>
  );
}

export default Header;