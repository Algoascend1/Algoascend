import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config/api';

import signupIllustration from '@/assets/signup-illustration.png';
import { Logo } from '@/components/logo';

import "../styles/auth.css";

import { toast } from 'react-toastify';

type Role = "student" | "professional";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    role: 'student' as Role
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleChange = (role: Role) => {
    setFormData({
      ...formData,
      role
    });
  };

  const validate = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.mobile ||
      !formData.password
    ) {
      return 'All fields are required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      return 'Invalid email format';
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      return 'Mobile number must be 10 digits';
    }

    if (formData.password.length < 8) {
      return 'Password must be at least 8 characters';
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validate();

    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        'https://algofinalweb-backend-rohit.onrender.com/api/auth/signup',
        {
          name: formData.fullName,
          email: formData.email,
          mobile: `+91${formData.mobile}`,
          password: formData.password,
          role: formData.role
        }
      );

      const { token } = response.data;

      localStorage.setItem('token', token);

      toast.success('Account created successfully');

      navigate('/profile');
    } catch (err: any) {
      console.error(err);

      toast.error(
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        'Signup failed'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = () => {
    window.location.href = `${API_URL}/api/auth/google`;
  };

  const handleAppleAuth = () => {
    window.location.href = `${API_URL}/api/auth/apple`;
  };

  return (
    <div className="min-h-screen bg-[#0F1115] flex flex-col">

      <nav className="flex items-center justify-between px-8 py-4">
        <Link to="/">
          <Logo />
        </Link>
      </nav>

      <div className="flex-1 flex">

        <div className="hidden lg:flex flex-1 flex-col justify-center px-16">
          <h1 className="text-5xl font-bold text-white leading-tight">
            Start your journey
            <br />
            <span className="text-blue-500">— AlgoAscend</span>
          </h1>

          <img
            src={signupIllustration}
            className="mt-10 rounded-3xl"
            alt="Signup"
          />
        </div>

        <div className="flex-1 flex items-center justify-center px-8">
          <div className="w-full max-w-md bg-[#18181B] rounded-3xl p-8 border border-gray-800">

            <h2 className="text-3xl font-bold text-white text-center">
              Create Account
            </h2>

            <div className="flex bg-[#0f0f1a] p-1 rounded-xl mt-6">

              <button
                type="button"
                onClick={() => handleRoleChange("student")}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                  formData.role === "student"
                    ? "bg-blue-600 text-white"
                    : "text-gray-400"
                }`}
              >
                Student
              </button>

              <button
                type="button"
                onClick={() => handleRoleChange("professional")}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                  formData.role === "professional"
                    ? "bg-blue-600 text-white"
                    : "text-gray-400"
                }`}
              >
                Professional
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 mt-6"
            >
              <input
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="input-dark"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="input-dark"
                required
              />

              <input
                name="mobile"
                type="tel"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                className="input-dark"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="input-dark"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 py-3 rounded-xl text-white font-bold"
              >
                {loading ? 'Creating...' : 'Sign Up'}
              </button>
            </form>

            <div className="flex flex-col gap-3 mt-3">

              <button
                onClick={handleGoogleAuth}
                className="w-full py-3 bg-[#0f0f1a] border border-gray-700 rounded-xl text-white"
              >
                Continue with Google
              </button>

              <button
                onClick={handleAppleAuth}
                className="w-full py-3 bg-[#0f0f1a] border border-gray-700 rounded-xl text-white"
              >
                Continue with Apple
              </button>

            </div>

            <p className="text-center text-gray-400 mt-4">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#3B82F6] hover:text-blue-300"
              >
                Login
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}
