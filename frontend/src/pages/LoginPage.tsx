import React, { useState } from 'react';
import { LoginForm } from '../components/LoginForm';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [error, setError] = useState<string | undefined>();
  const [success, setSuccess] = useState(false);

  const handleLogin = async (email: string, pass: string) => {
    setError(undefined);
    setSuccess(false);
    
    try {
      const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password: pass }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Save tokens
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);

      setSuccess(true);
      setTimeout(() => {
        onLoginSuccess();
      }, 1000);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="glass-card">
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <img src="/logo.png" alt="App Logo" style={{ width: '80px', height: '80px', borderRadius: '12px' }} />
      </div>
      <h1>Welcome Back</h1>
      <p>Please sign in to your account</p>
      {success ? (
        <div style={{ color: '#4ade80', textAlign: 'center', marginBottom: '1rem' }}>
          Login successful! Token received.
        </div>
      ) : (
        <LoginForm onSubmit={handleLogin} error={error} />
      )}
    </div>
  );
};
