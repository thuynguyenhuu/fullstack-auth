import { useEffect } from 'react';
import RegisterForm from '../components/auth/RegisterForm';

const RegisterPage = () => {
  useEffect(() => {
    document.title = 'Create Account';
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <h1 className="text-3xl font-bold text-center text-gray-900">Create an Account</h1>
        <RegisterForm />
      </div>
    </main>
  );
};

export default RegisterPage;