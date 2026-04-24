import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';

import Button from '../components/Button';
import MessageBox from '../components/MessageBox';
import { confirmPasswordReset } from '../services/auth';

export default function ResetPasswordPage() {
  const router = useRouter();
  const uid = typeof router.query.uid === 'string' ? router.query.uid : '';
  const token = typeof router.query.token === 'string' ? router.query.token : '';
  const [formData, setFormData] = useState({
    new_password: '',
    confirm_password: '',
  });
  const [message, setMessage] = useState('');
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
      await confirmPasswordReset({
        uid,
        token,
        ...formData,
      });
      setMessage('Password reset successfully. You can now log in.');
      setError('');
    } catch (resetError) {
      setError(resetError.message);
      setMessage('');
    }
  }

  return (
    <div className="form-shell items-center">
      <section className="space-y-5 rounded-[32px] border border-bronze/30 bg-mist px-5 py-8 text-white shadow-glow sm:px-8 sm:py-10">
        <p className="text-xs uppercase tracking-[0.35em] text-white/70">New password</p>
        <h1 className="text-4xl leading-none text-white sm:text-5xl lg:text-6xl">Choose a secure replacement.</h1>
        <p className="max-w-md text-sm leading-7 text-white/70">
          Finish the reset from the link you received and sign back in with your new password.
        </p>
      </section>

      <form className="form-card space-y-5" onSubmit={handleSubmit}>
        <div>
          <h2 className="text-4xl">Reset password</h2>
          <p className="mt-2 text-sm text-stone">Set a new password for your account.</p>
        </div>

        {!uid || !token ? <MessageBox variant="error">The reset link is incomplete or invalid.</MessageBox> : null}
        {message && <MessageBox variant="success">{message}</MessageBox>}
        {error && <MessageBox variant="error">{error}</MessageBox>}

        <label>
          New password
          <input
            name="new_password"
            type="password"
            value={formData.new_password}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Confirm new password
          <input
            name="confirm_password"
            type="password"
            value={formData.confirm_password}
            onChange={handleChange}
            required
          />
        </label>

        <Button type="submit" className="w-full" disabled={!uid || !token}>
          Save new password
        </Button>

        <p className="text-sm text-stone">
          Back to{' '}
          <Link
            href="/login"
            className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-[#EFBF04]"
          >
            login
          </Link>
        </p>
      </form>
    </div>
  );
}
