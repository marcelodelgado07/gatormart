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
import Home from "./pages/Home";
import About from "./pages/About";

function App () {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about/:slug" element={<About />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;