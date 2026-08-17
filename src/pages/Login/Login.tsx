import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';

export function Login() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    await login({
      email: String(formData.get('email')),
      password: String(formData.get('password')),
      rememberMe,
    });

    navigate('/dashboard');
  };

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      <section className="hidden bg-text lg:block">
        <img src="/images/carousel-2.jpg" alt="Gardener team preparing a home garden" className="h-full w-full object-cover opacity-75" />
      </section>
      <section className="flex items-center justify-center px-4 py-12 sm:px-6">
        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-border bg-white p-8 shadow-soft">
          <div className="mb-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary text-white">
              <Leaf size={24} aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-black text-text">Sign in to Gardener</h1>
            <p className="mt-2 text-sm text-muted">Manage customers, services, appointments, and reports.</p>
          </div>

          <div className="space-y-4">
            <Input label="Email" name="email" type="email" autoComplete="email" placeholder="you@gardener.example" required />
            <Input label="Password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 text-sm">
            <label className="flex items-center gap-2 text-muted">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              Remember me
            </label>
            <a href="mailto:support@gardener.example" className="font-semibold text-primary hover:text-primary/80">
              Forgot password?
            </a>
          </div>

          {error ? <p className="mt-4 rounded-md bg-error/10 p-3 text-sm font-semibold text-error">{error}</p> : null}

          <Button type="submit" className="mt-6 w-full" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Login'}
          </Button>

          <p className="mt-6 text-center text-sm text-muted">
            New to Gardener?{' '}
            <Link to="/register" className="font-bold text-primary hover:text-primary/80">
              Create an account
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
