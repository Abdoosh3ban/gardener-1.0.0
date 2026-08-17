import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PageLayout } from '../../components/layout/PageLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

export function Profile() {
  return (
    <PageLayout
      eyebrow="Profile"
      title="Garden manager profile"
      description="Reusable account details for authentication, team ownership, and future backend user settings."
    >
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <Card className="p-6">
          <img src="/images/testimonial-1.jpg" alt="Ava Morgan" className="h-24 w-24 rounded-full object-cover" />
          <h2 className="mt-4 text-2xl font-black text-text">Ava Morgan</h2>
          <p className="text-sm font-semibold text-primary">Garden Manager</p>
          <div className="mt-6 space-y-3 text-sm text-muted">
            <p className="flex items-center gap-2"><Mail size={16} /> ava@gardener.example</p>
            <p className="flex items-center gap-2"><Phone size={16} /> +1 (555) 018-4420</p>
            <p className="flex items-center gap-2"><MapPin size={16} /> Portland, Oregon</p>
            <p className="flex items-center gap-2"><ShieldCheck size={16} /> Verified Gardener account</p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-black text-text">Account settings</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Input label="Full name" defaultValue="Ava Morgan" />
            <Input label="Role" defaultValue="Garden Manager" />
            <Input label="Email" type="email" defaultValue="ava@gardener.example" />
            <Input label="Phone" defaultValue="+1 (555) 018-4420" />
            <Input label="Primary market" defaultValue="Residential and commercial gardens" className="sm:col-span-2" />
          </div>
          <div className="mt-6 flex justify-end">
            <Button>Save profile</Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}
