
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../Contexts/AuthContext";
import { useTheme } from "../Contexts/themes";
import Input from "../components/Input";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { darkMode } = useTheme();
  const { setAuthUser, setIsLoggedIn } = useAuth();
  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post("http://localhost:8080/accounts/login", {
        username,
        password,
      });

      const token = response.data.token;
      localStorage.setItem("token", token) || sessionStorage.setItem("token", token);

      setAuthUser({ username });
      setIsLoggedIn(true);

      navigate(-1);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials and try again.");
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${darkMode ? "bg-black" : "bg-white"}`}>
      <div className={`w-full max-w-md ${darkMode ? "bg-black border border-white" : "bg-white border border-black"} rounded-lg overflow-hidden`}>
        <div className={`p-6 text-center ${darkMode ? "border-b border-white" : "border-b border-black"}`}>
          <h1 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-black"}`}>Welcome Back</h1>
          <p className={`mt-1 ${darkMode ? "text-white" : "text-black"}`}>Sign in to your account</p>
        </div>
        
        <form onSubmit={loginUser} className="p-8 space-y-6">
          {error && (
            <div className={`p-4 rounded ${darkMode ? "bg-black border border-white" : "bg-white border border-black"}`}>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className={`ml-3 text-sm ${darkMode ? "text-white" : "text-black"}`}>{error}</p>
              </div>
            </div>
          )}

          <Input
            label="Username"
            id="username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
            icon={
              <svg className={`h-5 w-5 ${darkMode ? "text-white" : "text-black"}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            }
          />
          <Input
            label="Password"
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            icon={
              <svg className={`h-5 w-5 ${darkMode ? "text-white" : "text-black"}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            }
          />

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex justify-center py-2 px-4 rounded font-medium ${darkMode ? "bg-white text-black hover:bg-gray-200" : "bg-black text-white hover:bg-gray-800"} ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </>
              ) : 'Sign in'}
            </button>
          </div>
        </form>

        <div className={`px-8 pb-6 text-center ${darkMode ? "border-t border-white" : "border-t border-black"} pt-4`}>
          <p className={`text-sm ${darkMode ? "text-white" : "text-black"}`}>
            Don't have an account?{' '}
            <a href="/register" className={`font-medium ${darkMode ? "text-white hover:text-gray-300" : "text-black hover:text-gray-700"}`}>
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
