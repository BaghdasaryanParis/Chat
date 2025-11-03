'use client'
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        if (localStorage.getItem("isLoggedIn")) {
            router.push("/");
        }
    }, [router]);

    const logInAction = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const {firstName, lastName,userName, age, email, password} = Object.fromEntries(formData.entries());
        const response= await fetch('http://localhost:4000/api/',{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        })
        console.log(response)
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black-500 to-indigo-300 black">
            <div className="flex flex-col items-center justify-center gap-5 ">
                <h2 className="text-4xl font-bold mb-6">Sign up</h2>
                <form
                    onSubmit={logInAction}
                    className="flex flex-col gap-4 bg-white/10 p-8 rounded-xl shadow-lg w-80"
                >
                    <input
                        type="text"
                        placeholder="firstname"
                        name="firstname"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <input
                        type="text"
                        placeholder="lastname"
                        name="lastname"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <input
                        type="text"
                        placeholder="username"
                        name="username"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <input
                        type="number"
                        placeholder="age"
                        name="age"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <input
                        type="email"
                        placeholder="email"
                        name="email"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        name="password"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <button
                        type="submit"
                        className="p-3 bg-green-500 rounded-lg hover:bg-green-600 transition"
                    >
                        Login
                    </button>
                </form>
                <h2 className="text-4xl font-bold mb-6">Login</h2>
                <form
                    // action={}
                    className="flex flex-col gap-4 bg-white/10 p-8 rounded-xl shadow-lg w-80"
                >
                    <input
                        type="email"
                        placeholder="Email"
                        name="email"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        name="password"
                        className="p-3 rounded-lg text-black"
                        required
                    />
                    <button
                        type="submit"
                        className="p-3 bg-green-500 rounded-lg hover:bg-green-600 transition"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
