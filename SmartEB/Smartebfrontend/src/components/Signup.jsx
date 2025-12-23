import React, { useState } from 'react';
import { signup } from '../api/authApi';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    fatherName: '',
    dob: '',
    email: '',
    password: '',
    address: '',
    phoneNo: '',
    role: 'citizen',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await signup(formData);
      alert(response.data.message);
    } catch (error) {
      alert(error.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-5 overflow-hidden rounded-3xl bg-white shadow-2xl border border-secondary/50">
        <div className="hidden lg:flex lg:col-span-2 flex-col justify-between bg-primary text-light p-8">
          <div>
            <p className="text-secondary font-semibold uppercase tracking-[0.2em]">Smart EB</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight">Create your account</h1>
            <p className="mt-4 text-light/80">
              Sign up to manage your smart meter readings, pay bills securely, and track usage in real time.
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-dark font-semibold">1</span>
              <div>
                <p className="font-semibold">Account</p>
                <p className="text-sm text-light/80">Basic profile and login</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-dark font-semibold">2</span>
              <div>
                <p className="font-semibold">Contact</p>
                <p className="text-sm text-light/80">Address and phone</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-dark font-semibold">3</span>
              <div>
                <p className="font-semibold">Role</p>
                <p className="text-sm text-light/80">Citizen or admin</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-3 bg-white p-8">
          <div className="mb-8">
            <p className="text-sm font-semibold text-primary">Welcome</p>
            <h2 className="text-2xl font-bold text-dark">Sign up to continue</h2>
            <p className="text-sm text-dark/70 mt-1">We will use these details to create your Smart EB account.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Full name
                <input
                  name="name"
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Father's name
                <input
                  name="fatherName"
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Date of birth
                <input
                  name="dob"
                  type="date"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Role
                <select
                  name="role"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  value={formData.role}
                  required
                >
                  <option value="citizen">Citizen</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Email
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Phone number
                <input
                  name="phoneNo"
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Password
                <input
                  name="password"
                  type="password"
                  placeholder="Create a strong password"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
                Address
                <input
                  name="address"
                  placeholder="Street, City"
                  className="w-full rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary py-3 text-light font-semibold shadow-md transition hover:bg-dark focus:outline-none focus:ring-2 focus:ring-secondary/50"
            >
              Create account
            </button>

            <p className="text-center text-sm text-dark/70">
              Already have an account? <a className="font-semibold text-primary hover:text-dark" href="/login">Log in</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;