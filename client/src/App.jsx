import CardNav from "./components/CardNav";
import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
// import logo from "./assets/logo.png";

function App() {
  const items = [
    {
      label: "Products",
      bgColor: "#FF1E00", // Vibrant red
      textColor: "#fff",
      links: [
        {
          label: "All Products",
          href: "/products",
          ariaLabel: "All Products",
        },
      ],
    },
    {
      label: "Categories",
      bgColor: "#EFEBE4", // Warm beige
      textColor: "#111", // Dark text
      links: [
        {
          label: "Electronics",
          href: "/category/electronics",
          ariaLabel: "Electronics",
        },
      ],
    },
    {
      label: "Contact",
      bgColor: "#111", // Solid black
      textColor: "#fff",
      links: [
        {
          label: "Email",
          href: "/contact",
          ariaLabel: "Contact",
        },
      ],
    },
  ];

  return (
    <>
      <div>
      <CardNav
      logoAlt="Logo"
      items={items}
      baseColor="#EFEBE4" // Warm beige navbar background
      menuColor="#111" // Black menu button
      buttonBgColor="#FF1E00" // Vibrant red button
      buttonTextColor="#fff"
      />
    </div>
    <div>
      {/* <Register /> */}
      <Login />
    </div>
      </>
  );
}

export default App;