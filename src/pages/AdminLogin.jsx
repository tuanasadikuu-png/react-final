import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminLogin() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            setMessage("Please fill in all fields.");
            return;
        }

        if (
            formData.email === "admin@studioaksa.com" &&
            formData.password === "AksaAdmin123"
        ) {
            sessionStorage.setItem("isAdmin", "true");
            navigate("/admin");
        } else {
            setMessage("Invalid email or password.");
        }
    }

    return (
        <div className="min-h-screen bg-[#f8f5ef] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-5xl bg-white shadow-xl grid grid-cols-1 md:grid-cols-2">

                {/* Left Side */}
                <div className="bg-[#49382e] text-white flex flex-col justify-center items-center text-center p-12">

                    <h1 className="text-4xl font-serif text-[#c5a477]">
                        Studio Aksa
                    </h1>

                    <p className="uppercase tracking-[4px] text-xs mt-4 text-[#d4c7b8]">
                        Beauty & Elegance
                    </p>

                    <div className="w-16 h-[1px] bg-[#c5a477] my-8"></div>

                    <h2 className="text-3xl font-serif">
                        Administration Portal
                    </h2>

                    <p className="text-[#d4c7b8] mt-5 leading-7">
                        Manage your salon, appointments and daily activities
                        from one place.
                    </p>

                </div>

                {/* Right Side */}
                <div className="p-8 md:p-12 flex flex-col justify-center">

                    <div className="mb-10">
                        <p className="text-[#a8895c] uppercase tracking-[3px] text-xs mb-3">
                            Restricted Access
                        </p>

                        <h2 className="text-3xl font-serif text-[#49382e]">
                            Admin Login
                        </h2>

                        <p className="text-[#81746a] text-sm mt-3">
                            Sign in to access the administration dashboard.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div>
                            <label className="block text-sm text-[#49382e] mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter admin email"
                                className="w-full border border-[#e5ddd3] px-4 py-3 outline-none focus:border-[#c5a477]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-[#49382e] mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter admin password"
                                className="w-full border border-[#e5ddd3] px-4 py-3 outline-none focus:border-[#c5a477]"
                            />
                        </div>

                        {message && (
                            <p className="text-sm text-red-600">
                                {message}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-[#49382e] text-white py-4 uppercase tracking-[2px] text-sm hover:bg-[#6a5142] transition"
                        >
                            Login to Dashboard
                        </button>

                    </form>

                    <div className="text-center mt-8">
                        <Link
                            to="/"
                            className="text-sm text-[#a8895c] hover:underline"
                        >
                            Back to Website
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default AdminLogin;
