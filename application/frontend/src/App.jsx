// import Home from "./pages/Home";
//
// function App() {
//     return (
//         <Home />
//     );
// }
//
// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import "./App.css";
import SearchPage from "./pages/SearchPage";
import UserPage from "./pages/UserPage";
import Register from "./pages/Register";
function App () {
    return (
        <BrowserRouter>
            <Navbar />
            <main className ="app-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about/:slug" element={<About />} />
                    <Route path="/search" element={<SearchPage />} />
	   	            <Route path="/user" element={<UserPage />} />
                    <Route path="/register" element={<Register />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;
