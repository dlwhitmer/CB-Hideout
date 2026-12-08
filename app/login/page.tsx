"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";


function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  async function handleLogin() {
    const res = await fetch("/api/auth/login-user", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      window.location.href = redirectTo;
      return;
    }

    // console.log(data);
  }

  return (
    <div className="min-h-screen flex pt-5 justify-center bg-gray-400 text-white">
      <div className="w-[250p] bg-[#000080] rounded-lg max-h-fit shadow-lg">
        {" "}
        <h1 className="text-2xl font-bold mb-2 text-center">Login</h1>
        <div className="flex flex-col gap-1">
          <input
            className="p-2 bg-gray-800 border border-gray-700 rounded"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="p-2 bg-gray-800 border border-gray-700 rounded"
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="bg-blue-600 py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
        </div>
        <div className="mt-4 text-center">
          <p className="text-white text-sm ">
            Don’t have an account?{" "}
            <a href="/register" className="text-blue-400 hover:underline">
              Create one here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading login...</div>}>
      <LoginForm />
    </Suspense>
  );
}