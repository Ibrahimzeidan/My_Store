import Link from 'next/link';
import { useState } from 'react';

import Button from '../components/Button';
import MessageBox from '../components/MessageBox';
import { requestPasswordReset } from '../services/auth';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [resetPath, setResetPath] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const data = await requestPasswordReset({ email });
      setMessage(data.detail);
      setResetPath(data.reset_path || '');
      setError('');
    } catch (requestError) {
      setError(requestError.message);
      setMessage('');
      setResetPath('');
    }
  }

  return (
    <div className="form-shell items-center">
      <section className="space-y-5 rounded-[32px] border border-bronze/30 bg-mist px-5 py-8 text-white shadow-glow sm:px-8 sm:py-10">
        <p className="text-xs uppercase tracking-[0.35em] text-white/70">Reset access</p>
        <h1 className="text-4xl leading-none text-white sm:text-5xl lg:text-6xl">Request a new password link.</h1>
        <p className="max-w-md text-sm leading-7 text-white/70">
          For local development, the generated reset link is also shown on screen so you can test the flow fast.
        </p>
      </section>

      <form className="form-card space-y-5" onSubmit={handleSubmit}>
        <div>
          <h2 className="text-4xl">Forgot password</h2>
          <p className="mt-2 text-sm text-stone">Enter your email and we’ll generate a reset link.</p>
        </div>

        {message && <MessageBox variant="success">{message}</MessageBox>}
        {error && <MessageBox variant="error">{error}</MessageBox>}

        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>

        <Button type="submit" className="w-full">
          Send reset link
        </Button>

        {resetPath && (
          <MessageBox>
            <span>Development reset link: </span>
            <Link
              href={resetPath}
              className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-[#EFBF04]"
            >
              Open reset page
            </Link>
          </MessageBox>
        )}

        <p className="text-sm text-stone">
          Remembered it?{' '}
          <Link
            href="/login"
            className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-[#EFBF04]"
          >
            Back to login
          </Link>
        </p>
      </form>
    </div>
  );
}
