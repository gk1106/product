
import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import ProductCart from "./components/ProductCart";
import Home from "./components/Home";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <nav className="main-nav">
                <Link to="/" className="nav-brand">
                    OBJECT<span>.</span>
                </Link>

                <div className="nav-menu">
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductCart />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
