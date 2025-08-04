import { NavLink } from "react-router-dom";
import '../syle/navbar.css'; // ✅ Make sure the path is correct

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-link">Home</NavLink>
      <NavLink to="/about" className="nav-link">About</NavLink>
      <NavLink to="/body" className="nav-link">Add To Cart</NavLink>
      <NavLink to="/contact" className="nav-link">Contact</NavLink>
      <NavLink to="/restaurantCard" className="nav-link">RestaurantCard</NavLink>
      <NavLink to="/shimmer" className="nav-link">Shimmer</NavLink>
    </nav>
  );
}
