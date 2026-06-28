import { useState } from "react";
import Home from "./Components/Pages/Home/Home";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login/Login";

  function App() {
    const [count, setCount] = useState(0);

    return (
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </>
    );
  }


export default App;
