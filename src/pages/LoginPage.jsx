import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginPage() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (email.trim() === '' || password === '') {
      setError('Please enter your email and password.');
      return;
    }

    setError('');
    navigate('/overview');
  }

  return (
    <div className="auth-body">
      <main className="auth-card">

        {/* Left: welcome panel */}
        <section className="auth-welcome">
          <Link className="brand" to="/login">
            <span className="brand-mark" aria-hidden="true"></span>
            daymark
          </Link>
          <h1>A kinder way to get things done.</h1>
          <p>Gather your assignments, pick one small next step, and check in with yourself along the way.</p>
        </section>

        {/* Right: login form */}
        <section className="auth-form">
          <h2>Welcome back</h2>
          <p className="lede">Good to see you. Pick up where you left off.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@school.edu"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Your password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}

            <button className="button" type="submit">Log in</button>
          </form>
        </section>

      </main>
    </div>
  )

}

export default LoginPage