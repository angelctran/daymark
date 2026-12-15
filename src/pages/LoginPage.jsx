import { useState } from 'react';
import { Link } from 'react-router';
import Footer from '../components/Footer.jsx';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth';

function getAuthErrorMessage(error, isSignup) {
  switch (error.code) {
    case 'auth/email-already-in-use':
      return 'There is already an account with that email. Try logging in.';
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Choose a stronger password and try again.';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'The email or password is incorrect.';
    case 'auth/operation-not-allowed':
      return 'Email and password sign-in is unavailable. Please contact the Daymark team.';
    default:
      return isSignup ? 'Could not create your account. Please try again.' : 'Could not log in. Please try again.';
  }
}

function LoginPage(props) {
  const { isSignup = false } = props;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (isSignup && password !== confirmation) {
      setError('Enter the same password in both fields.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const auth = getAuth();
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (authError) {
      setError(getAuthErrorMessage(authError, isSignup));
      setSubmitting(false);
    }
  };

  const submitLabel = isSignup ? 'Create account' : 'Log in';

  return (
    <div className="auth-body">
      <main className="auth-card">
        <section className="auth-welcome">
          <Link className="brand" to="/login">
            <span className="brand-mark" aria-hidden="true"></span>
            Daymark
          </Link>
          <h1>A kinder way to get things done.</h1>
          <p>Gather your assignments, pick one small next step, and check in with yourself along the way.</p>
        </section>

        <section className="auth-form" aria-labelledby="auth-title">
          <h2 id="auth-title">{isSignup ? 'Create your Daymark account' : 'Welcome back'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@school.edu"
                autoComplete="email"
                value={email}
                required
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                value={password}
                minLength={isSignup ? 6 : undefined}
                required
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            {isSignup && (
              <div className="field">
                <label htmlFor="confirm-password">Confirm password</label>
                <input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  value={confirmation}
                  required
                  onChange={(event) => setConfirmation(event.target.value)}
                />
              </div>
            )}

            {error && <p className="form-error" role="alert">{error}</p>}

            <button className="button" type="submit" disabled={submitting}>
              {submitting ? 'Please wait…' : submitLabel}
            </button>
          </form>

          <p>
            {isSignup ? 'Already have an account? ' : 'New to Daymark? '}
            <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Sign up'}</Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default LoginPage;