"use client";
import axios from "axios";
import { useState, useEf } from "react";

export default function LoginPage() {

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });



    const [token, setToken] = useState("");

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:3000/auth/login", formData);
            console.log(response.data);
            setToken(response.data.access_token);
            setError("");

            localStorage.setItem("token", response.data.access_token);
        }
        catch (error) {

            setError(error.response?.data?.message || "An error occurred");
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }



    return (
        <div>
            <h1>Login Page</h1>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} /><br />
                <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} /><br />
                <button type="submit">Login</button>
            </form>

            {token && <p style={{ color: "green" }}>Login successful! Token: {token}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}