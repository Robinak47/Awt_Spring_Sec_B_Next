"use client";
import { use, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function DashboardPage() {

    const router = useRouter();

    useEffect(() => {

        const verifyToken = async () => {
            try {
                const response = await axios.get("http://localhost:3000/auth/current-user", {
                    headers: {
                        Authorization: `Bearer ${window.localStorage.getItem("token")}`,
                    },
                });


                if (response.data.role == "student") {
                    router.push("/student_dashboard");
                }
                else if (response.data.role == "admin") {
                    // Stay on the admin dashboard
                }
                else {
                    window.localStorage.removeItem("token");
                    router.push("/login");
                }
            } catch (error) {
                console.error("Token verification failed:", error);
                window.localStorage.removeItem("token");
                router.push("/login");
            }
        }

        const token = window.localStorage.getItem("token");
        if (!token) {
            router.push("/login");
        }

        else {
            verifyToken();
        }
    }, []);
    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome to the admin dashboard! Here you can manage your application.</p>
        </div>
    );
}