"use client";
import axios from "axios";
import { useState, useEf } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

    const router = useRouter();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });



    const [token, setToken] = useState("");
    const [role, setRole] = useState("");

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:3000/auth/login", formData);
            console.log(response.data);
            setToken(response.data.access_token);
            const decodedToken = JSON.parse(atob(response.data.access_token.split(".")[1]));
            setRole(decodedToken.role);

            setError("");

            localStorage.setItem("token", response.data.access_token);
            if (decodedToken.role === "admin") {
                router.push("/admin/dashboard");
            }
            else if (decodedToken.role === "student") {
                router.push("/student/dashboard");
            }
            else {
                setError("Unknown role");
            }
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

            {token && <p style={{ color: "green" }}>Login successful! Token: {token}, Role: {role}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}