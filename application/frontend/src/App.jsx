import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import "./App.css";
import SearchPage from "./pages/SearchPage";
import CreatePost from "./pages/CreatePost";
import UserPage from "./pages/UserPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ViewPostPage from "./pages/ViewPostPage.jsx";
import CreatePost from "./pages/CreatePost";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <main className="app-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about/:slug" element={<About />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/user" element={<UserPage />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/create-post" element={<CreatePost />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/posts/:postId" element={<ViewPostPage />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;