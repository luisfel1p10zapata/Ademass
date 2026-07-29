import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Info from "./pages/Info";
import Developers from "./pages/Developers";
import Articulos from "./pages/Articulos";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";


function App() {
    return (
        <BrowserRouter>
            <Header />

            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/info" element={<Info />} />
                <Route path="/developers" element={<Developers />} />
                <Route path="/articulos" element={<Articulos />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;