import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';

const SignUp: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignUp = async (email: string, pass: string) => {
    setError(null);
    setIsLoading(true);
    try {
      await signup(email, pass);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to sign up.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-text-main dark:text-slate-100">
            Create your Account
          </h2>
          <p className="mt-2 text-center text-sm text-text-light dark:text-slate-400">
            Start tracking your well-being today.
          </p>
        </div>
        <AuthForm
          onSubmit={handleSignUp}
          buttonText="Sign Up"
          isLoading={isLoading}
          error={error}
        />
        <p className="mt-4 text-center text-sm text-text-light dark:text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:text-blue-700">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;