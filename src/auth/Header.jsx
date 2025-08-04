import { useLocation, useNavigate, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import About from "../component/About";
import Contact from "../component/Contact";
import Navbar from "../component/Navbar";
import RestaurantCard from "../component/RestaurantCard";
import Shimmer from "../component/Shimmer";
import swiggyLogo from '../assets/swiggy-logo.png';
import '../syle/header.css';
import Body from "../component/Body";
import Signup from "./Signup";
import Logins from "./Logins";
import TransactionPage from "../component/TransactionPage";
import Home from "../component/Home";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [modalType, setModalType] = useState(null);
  const [checkItem, setCheckItem] = useState([]);
  const [getItems, setGetItems] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [navigationbarShow, setNavigationbarShow] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/signup") setModalType("signup");
    else if (location.pathname === "/login") setModalType("login");
    else setModalType(null);
  }, [location.pathname]);

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setLoggedInUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSuccess = (user) => {
    setLoggedInUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/");
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem("currentUser");
  };

  const toggleNavbar = () => {
    setNavigationbarShow(prev => !prev);
  };

  const closeNavbar = () => {
    setNavigationbarShow(false);
  };

  return (
    <>
      {/* Hamburger menu icon */}
      <div className="Bar-icons">
        <FaBars onClick={toggleNavbar} />
      </div>

      {/* Main Header container */}
      <div className="Main-container">
        <div className="main-header">
          <img src={swiggyLogo} alt="Swiggy logo" />
        </div>

        {/* Mobile sidebar */}
        <div className={`mobile-sidebar ${navigationbarShow ? "open" : ""}`}>
          <FaTimes className="close-icon" onClick={closeNavbar} />
          <Navbar />
        </div>

        <div className="auth-buttons">
          {loggedInUser ? (
            <>
              <p>
                <span>Welcome, </span>
                <strong>{loggedInUser.name}</strong>!
              </p>
              <button onClick={handleLogout} id="logoutbutton">Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("/signup")} id="signbutton">
                Sign Up
              </button>
              <button onClick={() => navigate("/login")} id="loginbutton">Login</button>
            </>
          )}
        </div>
      </div>

      {/* Modals for signup/login */}
      {modalType === "signup" && (
        <Signup onClose={() => navigate("/")} openLogin={() => navigate("/login")} />
      )}
      {modalType === "login" && (
        <Logins
          onClose={() => navigate("/")}
          openSignup={() => navigate("/signup")}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Routes */}
      <div className="Routes">
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/body" element={<Body senData={checkItem} setCheckItem={setCheckItem} />} />
          <Route
            path="/restaurantCard"
            element={
              <RestaurantCard
                checkItem={checkItem}
                setCheckItem={setCheckItem}
                setGetItems={setGetItems}
              />
            }
          />
          <Route path="/shimmer" element={<Shimmer />} />
          <Route path="/transaction" element={<TransactionPage />} />
          <Route
            path="/"
            element={
              <Home
                getdataApi={getItems}
                checkItem={checkItem}
                setCheckItem={setCheckItem}
              />
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default Header;
