import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';

export function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-xl">
        <EmptyState
          icon={<Sprout size={24} />}
          title="Page not found"
          description="The Gardener page you requested does not exist or has moved."
        />
        <div className="mt-6 text-center">
          <Link to="/">
            <Button>Return home</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
