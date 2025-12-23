import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/authApi';

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password });
      const user = res.data.user;
      const role = user.role;

      // Save to localStorage
      localStorage.setItem('userId', user.id);
      localStorage.setItem('userName', user.name);
      localStorage.setItem('userRole', role);

      // Set parent user state
      onLoginSuccess({ name: user.name, role: role, id: user.id });

      // Navigate based on role
      if (role === 'citizen') {
        navigate('/dashboard');
      } else if (role === 'admin') {
        navigate('/admin-dashboard'); // Redirect to the correct admin route
      } else {
        alert('Invalid role');
      }
    } catch (err) {
      alert('Login failed. Please check credentials.');
    }
  };

  const goToSignup = () => {
    navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-secondary/30 to-light flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-secondary/40">
        <div className="hidden md:flex flex-col justify-between bg-primary text-light p-8">
          <div>
            <p className="text-secondary font-semibold uppercase tracking-[0.2em]">Smart EB</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight">Welcome back</h1>
            <p className="mt-4 text-light/80">Access your dashboard, pay bills securely, and manage your smart meter readings.</p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-dark font-semibold">1</span>
              <div>
                <p className="font-semibold">Enter credentials</p>
                <p className="text-sm text-light/80">Email and password</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-dark font-semibold">2</span>
              <div>
                <p className="font-semibold">Choose role</p>
                <p className="text-sm text-light/80">Citizen or admin</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-dark font-semibold">3</span>
              <div>
                <p className="font-semibold">Manage account</p>
                <p className="text-sm text-light/80">Pay and track usage</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-white">
          <div className="mb-8">
            <p className="text-sm font-semibold text-primary">Login</p>
            <h2 className="text-2xl font-bold text-dark">Sign in to continue</h2>
            <p className="text-sm text-dark/70 mt-1">Enter your credentials to access Smart EB.</p>
          </div>

          <form className="space-y-4" onSubmit={handleLogin}>
            <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                required
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-dark">
              Password
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl border border-secondary/40 bg-light/60 px-4 py-3 text-dark placeholder:text-dark/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                required
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary py-3 text-light font-semibold shadow-md transition hover:bg-dark focus:outline-none focus:ring-2 focus:ring-secondary/50"
            >
              Login
            </button>

            <button
              type="button"
              onClick={goToSignup}
              className="w-full rounded-xl border border-primary py-3 text-primary font-semibold transition hover:bg-primary hover:text-light focus:outline-none focus:ring-2 focus:ring-secondary/50"
            >
              Create account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
