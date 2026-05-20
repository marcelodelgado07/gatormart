// REVIEW: Remove this commented-out block. Dead code should live in git history, not in the file.
// import Home from "./pages/Home";
//
// function App() {
//     return (
//         <Home />
//     );
// }
//
// export default App;

// REVIEW: Header only tracks one modification. Either update it to include all contributors
// or rely on git log for history — mixing both approaches is inconsistent. 
/**
 * App.jsx
 * Main application component with routing configuration.
 * Each Route maps a URL path to a page component.
 *
 * Modified by: Guiran Liu - added /register route
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import "./App.css";
import SearchPage from "./pages/SearchPage";
import UserPage from "./pages/UserPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ViewPostPage from "./pages/ViewPostPage";
import CreatePost from "./pages/CreatePost";
import PostSubmitted from "./pages/PostSubmitted";

function App () {
    return (
        <BrowserRouter>
            {/* 
            REVIEW: I recommend adding a comment to explain why Navbar sits outside Routes
            Example: Navbar is outside <Routes> so it persists and doesn't unmount on navigation
            */}
            <Navbar />
            <main className="app-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about/:slug" element={<About />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/user" element={<UserPage />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/posts/:postId" element={<ViewPostPage />} />
                    <Route path="/create-post" element={<CreatePost />} />
                    {/* 
                    REVIEW: Try to keep the name of the URL path consistent with naming convention
                    standards. For example, consider changing "/Post-Submitted" to "/post-submitted"
                    or "/post-submitted-confirmation" for better readability and consistency with other paths.
                    */}
                    <Route path="/Post-Submitted" element={<PostSubmitted />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;