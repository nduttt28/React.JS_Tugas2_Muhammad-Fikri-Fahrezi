import { BrowserRouter, Routes, Route } from "react-router-dom";
import Books from "./Pages/books";
import Home from "./Pages";
import Login from "./Pages/auth/login";
import Register from "./Pages/auth/register";
import Team from "./components/shared/Team";
import Contact from "./components/shared/Contact";
import "./App.css"; 

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Books />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;