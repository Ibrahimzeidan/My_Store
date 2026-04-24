import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';

import Button from '../components/Button';
import MessageBox from '../components/MessageBox';
import { registerUser } from '../services/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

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
      await registerUser(formData);
      setMessage('Account created. You can now log in.');
      setError('');
      setTimeout(() => router.push('/login'), 1000);
    } catch (registerError) {
      setError(registerError.message);
      setMessage('');
    }
  }

  return (
    <div className="form-shell items-center">
      <section className="space-y-5 rounded-[32px] border border-bronze/30 bg-mist px-5 py-8 shadow-card backdrop-blur sm:px-8 sm:py-10">
        <p className="text-xs uppercase tracking-[0.35em] text-bronze">New account</p>
        <h1 className="text-4xl leading-none sm:text-5xl lg:text-6xl">Create a profile with a cleaner first impression.</h1>
        <p className="max-w-md text-sm leading-7 text-stone">
          The structure stays beginner-friendly while the interface feels much closer to a polished product.
        </p>
      </section>

      <form className="form-card space-y-5" onSubmit={handleSubmit}>
        <div>
          <h2 className="text-4xl">Register</h2>
          <p className="mt-2 text-sm text-stone">Set up your details and start browsing the store.</p>
        </div>

        {message && <MessageBox variant="success">{message}</MessageBox>}
        {error && <MessageBox variant="error">{error}</MessageBox>}

        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            Username
            <input name="username" value={formData.username} onChange={handleChange} required />
          </label>

          <label>
            Email
            <input name="email" type="email" value={formData.email} onChange={handleChange} required />
          </label>

          <label>
            First name
            <input name="first_name" value={formData.first_name} onChange={handleChange} />
          </label>

          <label>
            Last name
            <input name="last_name" value={formData.last_name} onChange={handleChange} />
          </label>
        </div>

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
          Create account
        </Button>

        <p className="text-sm text-stone">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-[#EFBF04]"
          >
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}
