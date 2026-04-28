/**
 * Login.jsx
 * Login page for existing SFSU Marketplace users.
 * Handles frontend credential validation before API submission.
 *
 * Author: Binrong Zhu
 */
import "../styles/Login.css";
import { useState } from "react";

function Login() {
    const [formData, setFormData] = useState({
        sfsu_email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});

    // Update form fields as user types
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Validate all fields before submission
    const validate = () => {
        const newErrors = {};

        const email = formData.sfsu_email.trim();
        const password = formData.password.trim();

        if (!email) {
            newErrors.sfsu_email = "SFSU email is required";
        } else if (!email.endsWith("@sfsu.edu")) {
            newErrors.sfsu_email = "Email must be an SFSU email (@sfsu.edu)";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        } else {
            setErrors({});
            // TODO: connect to backend API
            console.log("Login submitted:", {
                ...formData,
                sfsu_email: formData.sfsu_email.trim(),
            })
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>

                    <div>
                        <label>SFSU Email</label>
                        <input
                            type="email"
                            name="sfsu_email"
                            value={formData.sfsu_email}
                            onChange={handleChange}
                            placeholder="example@sfsu.edu"
                        />
                        {errors.sfsu_email && <p className="error">{errors.sfsu_email}</p>}
                    </div>

                    <div>
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                        />
                        {errors.password && <p className="error">{errors.password}</p>}
                    </div>

                    <button type="submit">Login</button>

                    <p className="register-link">
                        Don't have an account? <a href="/register">Register</a>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Login;