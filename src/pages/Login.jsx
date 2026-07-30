import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { COUNTRIES, currencyForCountry } from '../data/currency.js';

const emptyForm = { name: '', email: '', password: '', country: '' };

export default function Login() {
  const { user, signup, login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState(user ? 'login' : 'signup');
  const [form, setForm] = useState(user ? { ...emptyForm, email: user.email, country: user.country } : emptyForm);
  const [formError, setFormError] = useState(null);

  const isSignup = mode === 'signup';
  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = () => {
    if (!form.email || !form.email.includes('@') || !form.password) {
      setFormError('Enter a valid email and password.');
      return;
    }
    if (isSignup) {
      if (!form.name || !form.country) {
        setFormError('Please fill in your name and country.');
        return;
      }
      signup({ name: form.name, email: form.email, country: form.country });
    } else {
      const result = login();
      if (!result) {
        setFormError('No account found, try signing up.');
        return;
      }
    }
    navigate('/');
  };

  return (
    <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen">
      <header className="px-6 py-[18px] border-b border-border">
        <div className="max-w-[1100px] mx-auto">
          <Link to="/" className="font-display font-extrabold text-xl text-accent">GLOWDROP</Link>
        </div>
      </header>

      <div className="flex items-center justify-center px-6 py-11">
        <div className="w-full max-w-[440px] bg-white dark:bg-darkCard rounded-3xl p-9 shadow-xl border border-border">
          <h1 className="font-display font-extrabold text-2xl text-center mb-1.5">{isSignup ? 'Join Glowdrop' : 'Welcome Back'}</h1>
          <p className="text-center text-subtle text-[13px] mb-6">{isSignup ? 'Create your account to start shopping' : 'Log in to continue'}</p>

          <div className="flex bg-[#F3E9DC] dark:bg-darkBorder rounded-full p-1 mb-6">
            <button onClick={() => setMode('login')} className={`flex-1 py-2.5 rounded-full text-[13px] font-bold ${!isSignup ? 'bg-white text-accent' : 'text-subtle'}`}>Log In</button>
            <button onClick={() => setMode('signup')} className={`flex-1 py-2.5 rounded-full text-[13px] font-bold ${isSignup ? 'bg-white text-accent' : 'text-subtle'}`}>Sign Up</button>
          </div>

          <div className="flex flex-col gap-3.5">
            {isSignup && (
              <input
                value={form.name}
                onChange={setField('name')}
                placeholder="Full name"
                className="px-4 py-3 rounded-xl border border-border dark:border-darkBorder bg-white dark:bg-darkBg text-ink dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent text-sm w-full box-border"
              />)}
            <input
              value={form.email}
              onChange={setField('email')}
              placeholder="Email address"
              className="px-4 py-3 rounded-xl border border-border dark:border-darkBorder bg-white dark:bg-darkBg text-ink dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent text-sm w-full box-border"
            />
            <input
              type="password"
              value={form.password}
              onChange={setField('password')}
              placeholder="Password"
              className="px-4 py-3 rounded-xl border border-border dark:border-darkBorder bg-white dark:bg-darkBg text-ink dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent text-sm w-full box-border"
            />
            {isSignup && (
              <div>
                <label className="text-xs font-bold text-subtle block mb-1.5">Country / Region</label>
                <select
                  value={form.country}
                  onChange={setField('country')}
                  className="px-4 py-3 rounded-xl border border-border dark:border-darkBorder bg-white dark:bg-darkBg text-ink dark:text-white focus:outline-none focus:ring-2 focus:ring-accent text-sm w-full box-border"
                >
                  <option value="">Select your country</option>

                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {formError && <div className="text-accent text-xs">{formError}</div>}

            <button onClick={submit} className="bg-accent text-white py-3.5 rounded-full font-bold mt-1.5">
              {isSignup ? 'Create Account' : 'Log In'}
            </button>
          </div>

          <div className="text-center mt-5">
            <Link to="/" className="text-subtle text-[13px]">Continue browsing as guest</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
