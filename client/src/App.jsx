import CardNav from "./components/CardNav";
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Register from "./pages/Register";
// import logo from "./assets/logo.png";

function App() {
  const items = [
    {
      label: "Products",
      bgColor: "#1B1722",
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
      bgColor: "#2F293A",
      textColor: "#fff",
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
      bgColor: "#3A3345",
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
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      />
    </div>
    <div>
      <Register />
    </div>
      </>
  );
}

export default App;