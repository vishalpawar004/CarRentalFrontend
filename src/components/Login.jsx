import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoginValidationRule } from "../Validation/LoginValidation";
import { RegisterValidationRule } from "../Validation/RegisterValidation";

const API_BASE = "http://localhost:8095";

const Login = ({ setShowLogin }) => {
    const navigate = useNavigate();

    const [mode, setMode] = useState("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    /* RESET FORM WHEN MODE CHANGES */
    useEffect(() => {
        setUsername("");
        setPassword("");
        setError("");
    }, [mode]);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const schema =
                mode === "login" ? LoginValidationRule : RegisterValidationRule;

            await schema.validate(
                { username, password },
                { abortEarly: false }
            );

            if (mode === "register") {
                /* REGISTER */
                const registerResponse = await fetch(API_BASE + "/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password }),
                });

                const registerData = await registerResponse.json();

                if (!registerResponse.ok) {
                    throw new Error(
                        registerData?.message || "Username already registered"
                    );
                }

                /* AUTO LOGIN */
                const loginResponse = await fetch(API_BASE + "/auth/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password }),
                });

                const loginData = await loginResponse.json();

                if (!loginResponse.ok) {
                    throw new Error(loginData?.message || "Invalid login");
                }

                localStorage.setItem("token", loginData.jwt);
                localStorage.setItem("customersId", loginData.customersId);
                localStorage.setItem("username", username);
                localStorage.setItem("isLoggedIn", "true");

                setShowLogin(false);
                navigate("/setaddress");
            } else {
                /* LOGIN */
                const response = await fetch(API_BASE + "/auth/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password }),
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data?.message || "Invalid login");
                }

                localStorage.setItem("token", data.jwt);
                localStorage.setItem("customersId", data.customersId);
                localStorage.setItem("username", username);
                localStorage.setItem("isLoggedIn", "true");

                setShowLogin(false);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            onClick={() => setShowLogin(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        >
            <form
                onSubmit={onSubmitHandler}
                onClick={(e) => e.stopPropagation()}
                className="w-80 sm:w-[360px] bg-white p-8 rounded-lg shadow-xl flex flex-col gap-4"
            >
                <h2 className="text-2xl font-semibold text-center">
                    {mode === "login" ? "Login" : "Create Account"}
                </h2>

                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="border p-2 rounded"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2 rounded"
                />

                {error && (
                    <p className="text-red-500 text-sm text-center">{error}</p>
                )}

                <button className="bg-indigo-600 text-white py-2 rounded">
                    {loading
                        ? "Please wait..."
                        : mode === "login"
                            ? "Login"
                            : "Register"}
                </button>

                <p className="text-center text-sm">
                    {mode === "login" ? (
                        <span
                            onClick={() => setMode("register")}
                            className="text-indigo-600 cursor-pointer"
                        >
                            Register
                        </span>
                    ) : (
                        <span
                            onClick={() => setMode("login")}
                            className="text-indigo-600 cursor-pointer"
                        >
                            Login
                        </span>
                    )}
                </p>
            </form>
        </div>
    );
};

export default Login;
