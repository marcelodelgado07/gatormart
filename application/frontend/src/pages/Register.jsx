/**
 * Register.jsx
 * Registration page for new SFSU Marketplace users.
 * Handles frontend credential validation before API submission.
 *
 * 
 * Author: Guiran Liu
 */
import "../styles/Register.css";
import { useState } from "react";

function Register() {
    const [formData, setFormData] = useState({
        sfsu_email: "",
        display_name: "",
        password: "",
        confirm_password: "",
    });

    const [errors, setErrors] = useState({});

    // Update form fields as user types
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Validate all fields before submission
    const validate = () => {
        const newErrors = {};

        if (!formData.sfsu_email.endsWith("@sfsu.edu")) {
            newErrors.sfsu_email = "Email must be an SFSU email (@sfsu.edu)";
        }
        if (!formData.display_name) {
            newErrors.display_name = "Display name is required";
        }
        if (!formData.password) {
            newErrors.password = "Password is required";
        }
        if (formData.password !== formData.confirm_password) {
            newErrors.confirm_password = "Passwords do not match";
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
            console.log("Form submitted:", formData);
        }
    };

    return (
        <div className="register-container">
            <h2>Create an Account</h2>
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
                    <label>Display Name</label>
                    <input
                        type="text"
                        name="display_name"
                        value={formData.display_name}
                        onChange={handleChange}
                        placeholder="Your name"
                    />
                    {errors.display_name && <p className="error">{errors.display_name}</p>}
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

                <div>
                    <label>Confirm Password</label>
                    <input
                        type="password"
                        name="confirm_password"
                        value={formData.confirm_password}
                        onChange={handleChange}
                        placeholder="Re-enter password"
                    />
                    {errors.confirm_password && <p className="error">{errors.confirm_password}</p>}
                </div>

                <button type="submit">Register</button>

            </form>
        </div>
    );
}

export default Register;