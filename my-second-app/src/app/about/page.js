
"use client";
export default function About() {
    const token = localStorage.getItem("token");


    return (
        <div className=" p-4 text-center-xl text-bold-800 text-green-500">
            <h1>About Us</h1>
            <p>XYZ is a renowned company in the industry.</p>
            <p>We specialize in providing top-notch services to our clients.</p>
            {token ? (
                <p className="text-green-500">You are logged in! Your token: {token}</p>
            ) : (
                <p className="text-red-500">You are not logged in. Please log in to access more features.</p>
            )}
        </div>
    )

}