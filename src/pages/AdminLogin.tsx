
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import AdminLoginGateway from '@/components/auth/AdminLoginGateway';
import SEO from '@/components/seo/SEO';

const AdminLogin = () => {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();

  // Show loading while checking auth state
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
        <span className="ml-2 text-foreground">Checking authentication...</span>
      </div>
    );
  }

  // If already authenticated and admin, redirect to admin dashboard
  if (isAuthenticated && isAdmin) {
    console.log('🔄 Already authenticated admin, redirecting to dashboard');
    return <Navigate to="/admin/shield" replace />;
  }

  // If authenticated but not admin, redirect to regular dashboard
  if (isAuthenticated && !isAdmin) {
    console.log('🔄 Authenticated but not admin, redirecting to dashboard');
    return <Navigate to="/admin" replace />;
  }

  const handleLoginComplete = (success: boolean) => {
    console.log('🔄 Login complete, success:', success);
    if (success) {
      // The AdminLoginGateway handles the redirect now
    }
  };

  return (
    <>
      <SEO title="Admin sign in: A.R.I.A™" description="Administrator sign in." path="/admin/login" noIndex />
      <AdminLoginGateway onComplete={handleLoginComplete} />
    </>
  );
};

export default AdminLogin;
