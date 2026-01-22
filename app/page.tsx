"use client";
import Image from "next/image";
import Modal from "@/components/Modal";
import { FormEvent, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

export default function Home() {
  const [UserName, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const hadleLogin = async (e: any) => {
    e.preventDefault();

    setError("");

    const res = await axios.post(
      "https://resback.sampaarsh.cloud/users/login",
      { UserName, Password },
    );

    const data = await res.data;
    // console.log(data);

    if (data.error) {
      setError("Invalid username or password");
      return;
    }

    const token = data.data.token;
    localStorage.setItem("token", token);

    const decoded = await jwtDecode(token);

    console.log(decoded.data.UserRole);

    router.push("/manager");
  };

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-linear-to-r from-white to-gray-50 transition-colors">
        <div className="mt-10 p-6 sm:mx-auto sm:w-full sm:max-w-sm rounded-lg border border-2 border-black">
          <form className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="block text-sm/6 font-medium text-gray-600"
              >
                User Name
              </label>
              <div className="mt-2">
                <input
                  id="username"
                  name="username"
                  value={UserName}
                  onChange={(e) => setUsername(e.target.value)}
                  type="text"
                  required
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-gray-600 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-gray-600"
                >
                  Password
                </label>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  value={Password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-gray-600 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                onClick={hadleLogin}
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Log in
              </button>
            </div>

            {error && <p className="text-center text-red-600">{error}</p>}
          </form>
        </div>
      </div>
    </>
  );
}
