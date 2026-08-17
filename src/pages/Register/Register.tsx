import { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';

export function Register() {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuth();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    await register({
      name: String(formData.get('name')),
      email: String(formData.get('email')),
      phone: String(formData.get('phone')),
      password: String(formData.get('password')),
      confirmPassword: String(formData.get('confirmPassword')),
    });

    navigate('/dashboard');
  };

  return (
    <main className="bg-background px-4 py-12 sm:px-6">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-2xl rounded-lg border border-border bg-white p-8 shadow-soft">
        <div className="mb-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary text-white">
            <Sprout size={24} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-black text-text">Create your Gardener account</h1>
          <p className="mt-2 text-sm text-muted">Start with a demo-ready account that can later connect to a real backend.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" name="name" autoComplete="name" placeholder="Ava Morgan" required />
          <Input label="Email" name="email" type="email" autoComplete="email" placeholder="you@gardener.example" required />
          <Input label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 018-4420" required />
          <Input label="Password" name="password" type="password" autoComplete="new-password" placeholder="Create password" required />
          <Input label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Repeat password" required className="sm:col-span-2" />
        </div>

        {error ? <p className="mt-4 rounded-md bg-error/10 p-3 text-sm font-semibold text-error">{error}</p> : null}

        <Button type="submit" className="mt-6 w-full" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Register'}
        </Button>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-primary hover:text-primary/80">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
