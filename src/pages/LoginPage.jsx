import React, { useState } from 'react';
import { LoginForm } from '../components/auth/LoginForm';
import { SignupForm } from '../components/auth/SignupForm';
import { colors } from '../styles/colors';

export const LoginPage = () => {
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.light,
      padding: '16px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '500px',
        backgroundColor: colors.white,
        borderRadius: '16px',
        padding: '48px 32px',
        boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>📚 StudyHub</h1>
          <p style={{ color: colors.gray500 }}>Study smarter. Not harder.</p>
        </div>

        {showSignup ? (
          <SignupForm onSwitchToLogin={() => setShowSignup(false)} />
        ) : (
          <LoginForm onSwitchToSignup={() => setShowSignup(true)} />
        )}
      </div>
    </div>
  );
};