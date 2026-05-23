import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { colors } from '../../styles/colors';

export const SignupForm = ({ onSwitchToLogin }) => {
  const navigate = useNavigate();
  const signup = useAuthStore(state => state.signup);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      await signup(email, password, displayName);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '400px' }}>
      <h2>Join StudyHub</h2>
      <p style={{ marginBottom: '24px', color: colors.gray500 }}>
        Create your free account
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
        type="text"
        label="Full Name"
        placeholder="Alex Chen"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        required
      />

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
        placeholder="At least 6 characters"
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
        {loading ? 'Creating account...' : 'Create account'}
      </Button>

      <p style={{ textAlign: 'center', fontSize: '14px' }}>
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          style={{
            background: 'none',
            border: 'none',
            color: colors.primary,
            fontWeight: '600',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          Sign in
        </button>
      </p>
    </form>
  );
};