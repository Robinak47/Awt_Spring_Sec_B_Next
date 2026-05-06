"use client";
import axios from "axios";
import { useState } from "react";


export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [token, setToken] = useState("");
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:3000/auth/login", formData);
            console.log("Login successful:", response.data);
            setToken(response.data.access_token);
            window.localStorage.setItem("token", response.data.access_token);
            setError("");

            try {
                const userResponse = await axios.get("http://localhost:3000/auth/current-user", {
                    headers: {
                        Authorization: `Bearer ${window.localStorage.getItem("token")}`,
                    },
                });
                if (userResponse.data.role === "admin") {
                    window.location.href = "/admin_dashboard";
                } else if (userResponse.data.role === "student") {
                    window.location.href = "/student_dashboard";
                } else {
                    setError("Unknown user role.");
                }

            } catch (userError) {
                console.error("Failed to fetch user info:", userError);
            }
        } catch (error) {
            console.error("Login failed:", error);
            if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError("An error occurred during login.");
            }
        }
    }
    return (
        <div>
            <h1>Login Page</h1>
            <p>Please enter your credentials to log in.</p>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {token && <p style={{ color: "green" }}>Login successful! Token: {token}</p>}

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Email" name="email" value={formData.email} onChange={handleInputChange} /><br />
                <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleInputChange} /><br />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}