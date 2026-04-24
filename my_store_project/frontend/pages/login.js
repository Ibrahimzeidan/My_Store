import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';

import Button from '../components/Button';
import MessageBox from '../components/MessageBox';
import { loginUser } from '../services/auth';

export default function LoginPage() {
  const router = useRouter();
  const nextPath = typeof router.query.next === 'string' ? router.query.next : '/products';
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await loginUser(formData);
      router.push(nextPath);
    } catch (loginError) {
      setError(loginError.message);
    }
  }

  return (
    <div className="form-shell items-center">
      <section className="space-y-5 rounded-[32px] border border-bronze/30 bg-mist px-5 py-8 text-white shadow-glow sm:px-8 sm:py-10">
        <p className="text-xs uppercase tracking-[0.35em] text-white/70">Welcome back</p>
        <h1 className="text-4xl leading-none text-white sm:text-5xl lg:text-6xl">Sign in to continue shopping.</h1>
        <p className="max-w-md text-sm leading-7 text-white/70">
          The layout is intentionally simple, but the styling aims to feel elevated and confident.
        </p>
      </section>

      <form className="form-card space-y-5" onSubmit={handleSubmit}>
        <div>
          <h2 className="text-4xl">Login</h2>
          <p className="mt-2 text-sm text-stone">Use your username and password to access your account.</p>
        </div>

        {error && <MessageBox variant="error">{error}</MessageBox>}

        <label>
          Username
          <input name="username" value={formData.username} onChange={handleChange} required />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>

        <Button type="submit" className="w-full">
          Login
        </Button>

        <p className="text-sm text-stone">
          <Link
            href="/forgot-password"
            className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-[#EFBF04]"
          >
            Forgot your password?
          </Link>
        </p>

        <p className="text-sm text-stone">
          No account yet?{' '}
          <Link
            href="/register"
            className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-[#EFBF04]"
          >
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
}
