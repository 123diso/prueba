import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Battle from "./pages/Battle";

function App() {
  return (
    <>
      <p>Hola </p>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Battle" element={<Battle />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
