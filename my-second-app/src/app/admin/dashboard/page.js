"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
        }
        else {
            const decodedToken = JSON.parse(atob(token.split(".")[1]));
            if (decodedToken.role !== "admin") {
                if (decodedToken.role === "student") {
                    router.push("/student/dashboard");
                }
                else {
                    router.push("/login");
                }
            }
        }
    }, []);
    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome to the admin dashboard! Only users with the admin role can access this page.</p>
        </div>
    );
}