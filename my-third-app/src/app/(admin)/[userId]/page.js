"use client";
import { useRouter } from 'next/navigation';
import { useEffect, useState, use } from 'react';
import axios from 'axios';
import React from 'react';


export default function UserDetails({ params }) {

    const { userId } = React.use(params);
    const [userDetails, setUserDetails] = useState(null);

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

                    try {
                        const userDetails = await axios.get(`http://localhost:3000/auth/user/${userId}`, {
                            headers: {
                                Authorization: `Bearer ${window.localStorage.getItem("token")}`,
                            },
                        });
                        console.log(userDetails.data);
                        setUserDetails(userDetails.data);
                    }

                    catch (error) {
                        console.error("Failed to fetch user details:", error);
                    }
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
            <h1>User Details</h1>
            <p>User ID: {userId}</p>


            <div>
                {userDetails ? (
                    <div>
                        <p>User ID: {userDetails.id}</p>
                        <p>Email: {userDetails.email}</p>
                        <p>Role: {userDetails.role}</p>
                    </div>
                ) : (
                    <p>Loading user details...</p>
                )}
            </div>
        </div>
    );
}