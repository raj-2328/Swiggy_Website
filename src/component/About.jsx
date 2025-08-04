import React, { useState } from "react";
import "../syle/about.css";

function About() {
  const [accepted, setAccepted] = useState(false);

  function handleCheckboxChange(event) {
    const isChecked = event.target.checked;

    if (isChecked) {
      window.alert("Are you agree with this Condition");
    }

    setAccepted(isChecked);
  }

  return (
    <div className="main-cantainer">
      <h1 className="heading">Introduction</h1>
      <p className="information">
        Welcome to Swiggy, India’s leading online food ordering and delivery platform, founded in 2014.
        Our mission is to bring delicious meals from your favorite restaurants directly to your doorstep quickly and reliably.
        We offer a wide variety of cuisines — from local street food to gourmet dining — partnering with thousands of restaurants to satisfy every craving and budget.
        Using our user-friendly app, customers can easily browse menus, place orders securely, and track their food in real time.
        Our advanced delivery network ensures your meals arrive fresh and hot, often within 30 minutes.
        At Swiggy, we are committed to maintaining the highest standards of hygiene and sustainability by working closely with our restaurant partners and encouraging eco-friendly packaging.
        With 24/7 customer support, we are always ready to assist you and make your food ordering experience smooth and enjoyable.
        Thank you for choosing Swiggy — we’re excited to serve you and help you discover the best food experiences in your city.
      </p>

      <h2 className="services">Our Services Include:</h2>
      <ul>
        <li>Wide variety of cuisines, from street food to gourmet dining</li>
        <li>Partnership with thousands of restaurants across multiple cities</li>
        <li>User-friendly app and website for easy browsing and ordering</li>
        <li>Secure and multiple payment options</li>
        <li>Real-time order tracking</li>
        <li>Fast and reliable delivery within 30 minutes on average</li>
        <li>Strict hygiene and safety standards</li>
        <li>Eco-friendly packaging initiatives</li>
        <li>24/7 customer support to assist you anytime</li>
      </ul>

      <p className="message">
        <input
          type="checkbox"
          className="checkbox"
          onChange={handleCheckboxChange}
          checked={accepted}
        />
        I agree to the above terms and conditions.
      </p>

      <button
        className="btn-accept"
        disabled={!accepted}
        onClick={() => alert("Thank you for accepting!")}
      >
        Accept
      </button>
    </div>
  );
}

export default About;
