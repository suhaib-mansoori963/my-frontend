import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Products from "./Component/Product";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Products />
      <ToastContainer position="top-right" reverseOrder={false} />
    </>
  );
}

export default App;
