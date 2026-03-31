import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="product-image" />
      <h3>{product.name}</h3>
      <p>Rs. {product.price}</p>
      <p>{product.category}</p>
      <p>Stock: {product.stock}</p>

      <div className="card-buttons">
        <Link to={`/products/${product.id}`}>
          <button>View</button>
        </Link>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;