import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, we check if email contains 'admin' to set role
    const role = email.includes('admin') ? 'admin' : 'user';
    login(email, role);
    navigate(role === 'admin' ? '/admin' : '/');
  };
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h1>
          <p className="mt-2 text-slate-600">
            {isLogin ? 'Sign in to your account' : 'Join us to start shopping'}
          </p>
        </div>

        <Card>
          <div className="flex border-b border-slate-100 mb-6">
            <button
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${isLogin ? 'border-amber-500 text-amber-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              onClick={() => setIsLogin(true)}>

              Sign In
            </button>
            <button
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${!isLogin ? 'border-amber-500 text-amber-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              onClick={() => setIsLogin(false)}>

              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin &&
            <Input label="Full Name" placeholder="John Doe" required />
            }
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required />


            <div className="pt-2">
              <Button type="submit" fullWidth variant="secondary">
                {isLogin ? 'Sign In' : 'Create Account'}
              </Button>
            </div>

            <div className="text-center text-xs text-slate-500 mt-4">
              <p>Demo Credentials:</p>
              <p>User: user@example.com</p>
              <p>Admin: admin@techstore.com</p>
            </div>
          </form>
        </Card>
      </div>
    </div>);

}