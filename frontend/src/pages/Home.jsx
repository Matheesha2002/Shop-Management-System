import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <h1>Welcome to My Shop</h1>
      <p>Buy quality products at affordable prices.</p>
      <Link to="/products">
        <button>Shop Now</button>
      </Link>
    </div>
  );
}

export default Home;