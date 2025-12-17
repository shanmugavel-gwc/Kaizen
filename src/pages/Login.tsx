import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserRole } from '@/types/kaizen';
import { Zap, User, Shield, Cog, Crown, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from '../assets/image.png'

const roles: { value: UserRole; label: string; icon: typeof User; description: string }[] = [
  { value: 'operator', label: 'Operator', icon: User, description: 'Shopfloor worker' },
  { value: 'supervisor', label: 'Supervisor', icon: Shield, description: 'Team lead' },
  { value: 'ci_lead', label: 'CI/Lean Lead', icon: Cog, description: 'Continuous improvement' },
  { value: 'plant_head', label: 'Plant Head', icon: Crown, description: 'Plant manager' },
  { value: 'admin', label: 'Admin', icon: Settings, description: 'System admin' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('operator');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password, selectedRole);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/20 via-background to-info/10 items-center justify-center p-12">
        <div className="max-w-md text-center">
          {/* <div className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-primary mb-8">
            <Zap className="h-10 w-10 text-primary-foreground" />
          </div> */}
           <img src={Logo} alt=""  className='w-92 h-16 object-contain mx-auto mb-6' />
          <h1 className="text-4xl font-bold mb-4">
            Kaizen <span className="text-gradient">Manufacturing</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Continuous improvement platform for manufacturing excellence. Track, implement, and standardize improvements across your operations.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-4 text-center">
            <div className="glass-card p-4">
              <p className="text-2xl font-bold text-primary">138</p>
              <p className="text-xs text-muted-foreground">Active Kaizens</p>
            </div>
            <div className="glass-card p-4">
              <p className="text-2xl font-bold text-success">23%</p>
              <p className="text-xs text-muted-foreground">Avg Improvement</p>
            </div>
            <div className="glass-card p-4">
              <p className="text-2xl font-bold text-info">$2.4M</p>
              <p className="text-xs text-muted-foreground">Savings YTD</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
              <Zap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Kaizen</span>
          </div>

            <img src={Logo} alt=""  className='w-48 h-16  object-contain mx-auto mb-6' />
          <div className="text-center mb-8">
            <h1 className='font-bold text-lg'>Kaizen Smart App</h1>
            <p className="text-muted-foreground mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-3">
              <Label>Select Role</Label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.value;
                  return (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setSelectedRole(role.value)}
                      className={cn(
                        'flex flex-col items-center gap-1 p-3 rounded-lg border transition-all',
                        isSelected
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{role.label}</span>
                      <span className="text-[10px] text-muted-foreground">{role.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Button type="submit" className="w-full h-11" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Demo mode: Select any role and click Sign in
          </p>
        </div>
      </div>
    </div>
  );
}
