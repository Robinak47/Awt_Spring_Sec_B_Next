"use client";
import { use, useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";


export default function AllUsers() {

    const [userList, setUserList] = useState([]);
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
                        const userList = await axios.get("http://localhost:3000/auth/all-users", {
                            headers: {
                                Authorization: `Bearer ${window.localStorage.getItem("token")}`,
                            },
                        });
                        setUserList(userList.data);
                    }
                    catch (error) {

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
            <h1>All Users</h1>
            <table className=" border-1 text-center w-full">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {userList.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td><button className=" bg-green-300 border-1 hover:bg-green-500 text-black" onClick={() => router.push(`/${user.id}`)}>Next</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}