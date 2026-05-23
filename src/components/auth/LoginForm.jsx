import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { colors } from '../../styles/colors';

export const LoginForm = ({ onSwitchToSignup }) => {
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '400px' }}>
      <h2>Welcome back</h2>
      <p style={{ marginBottom: '24px', color: colors.gray500 }}>
        Sign in to your account
      </p>

      {error && (
        <div style={{
          backgroundColor: '#FFEBEE',
          color: colors.error,
          padding: '12px 16px',
          borderRadius: '8px',
          marginBottom: '16px',
        }}>
          {error}
        </div>
      )}

      <Input
        type="email"
        label="Email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <Input
        type="password"
        label="Password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <Button 
        type="submit" 
        fullWidth 
        disabled={loading}
        style={{ marginBottom: '16px' }}
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </Button>

      <p style={{ textAlign: 'center', fontSize: '14px' }}>
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToSignup}
          style={{
            background: 'none',
            border: 'none',
            color: colors.primary,
            fontWeight: '600',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          Sign up
        </button>
      </p>
    </form>
  );
};