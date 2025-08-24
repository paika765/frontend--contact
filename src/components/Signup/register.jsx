import React from "react";
import { Link, useNavigate } from "react-router-dom";
import user_icon from "../../assets/user.png";
import email_icon from "../../assets/email.png";
import password_icon from "../../assets/password.png"
import { useSignup } from "../../hook/signupHook";

const Signup = () => {
  const navigate = useNavigate();
  const {
    user,
    validationErrors,
    storeError,
    loading,
    handleChange,
    handleSubmit
  } = useSignup();

  const onSignupSuccess = () => {
    alert("Signup successful! You can now login.");
    navigate("/login");
  };

  const allErrors = { ...validationErrors };
  if (storeError && !allErrors.general) {
    allErrors.general = storeError;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md overflow-hidden p-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900">Sign Up</div>
          <div className="mt-2 w-16 h-1 bg-indigo-600 mx-auto rounded"></div>
        </div>

        <form onSubmit={(e) => handleSubmit(e, onSignupSuccess)} className="mt-8 space-y-6">
          {allErrors.general && (
            <div className="text-red-600 text-sm text-center mb-4">
              {allErrors.general}
            </div>
          )}

          <div className="space-y-4">
            <div className={`flex items-center border rounded-md px-3 py-2 shadow-sm focus-within:ring-1 focus-within:ring-indigo-600 focus-within:border-indigo-600 ${
              validationErrors.name ? "border-red-500" : "border-gray-300"
            }`}>
              <img src={user_icon} alt="User" className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="flex-1 border-0 bg-transparent placeholder-gray-400 focus:ring-0 text-gray-900 ml-2"
                required
              />
            </div>
            {validationErrors.name && (
              <div className="text-red-500 text-sm">{validationErrors.name}</div>
            )}
            
            <div className={`flex items-center border rounded-md px-3 py-2 shadow-sm focus-within:ring-1 focus-within:ring-indigo-600 focus-within:border-indigo-600 ${
              validationErrors.email ? "border-red-500" : "border-gray-300"
            }`}>
              <img src={email_icon} alt="Email" className="h-5 w-5 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="flex-1 border-0 bg-transparent placeholder-gray-400 focus:ring-0 text-gray-900 ml-2"
                required
              />
            </div>
            {validationErrors.email && (
              <div className="text-red-500 text-sm">{validationErrors.email}</div>
            )}
            
            <div className={`flex items-center border rounded-md px-3 py-2 shadow-sm focus-within:ring-1 focus-within:ring-indigo-600 focus-within:border-indigo-600 ${
              validationErrors.password ? "border-red-500" : "border-gray-300"
            }`}>
              <img src={password_icon} alt="Password" className="h-5 w-5 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                name="password"
                value={user.password}
                onChange={handleChange}
                className="flex-1 border-0 bg-transparent placeholder-gray-400 focus:ring-0 text-gray-900 ml-2"
                required
              />
            </div>
            {validationErrors.password && (
              <div className="text-red-500 text-sm">{validationErrors.password}</div>
            )}
          </div>

          <div>
            <button 
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;