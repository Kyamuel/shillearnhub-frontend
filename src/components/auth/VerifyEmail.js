import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const VerifyEmail = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { token } = useParams();
  const { verifyEmail, resendVerificationEmail, currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // If token is provided in URL, verify email
    if (token) {
      verifyEmailWithToken(token);
    }
  }, [token]);

  useEffect(() => {
    // Countdown for resend button
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const verifyEmailWithToken = async (token) => {
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await verifyEmail(token);
      setMessage('Email verified successfully! You can now log in.');
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to verify email');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await resendVerificationEmail();
      setMessage('Verification email has been sent. Please check your inbox.');
      setCountdown(60); // Disable resend button for 60 seconds
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend verification email');
    } finally {
      setLoading(false);
    }
  };

  // If token is provided, show verification result
  if (token) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Email Verification</h2>
        
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        {message && (
          <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{message}</span>
          </div>
        )}
        
        {loading && <p className="text-gray-600">Verifying your email...</p>}
        
        <div className="mt-6">
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
            Back to login
          </Link>
        </div>
      </div>
    );
  }

  // If no token, show instructions and resend option
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Verify Your Email</h2>
      
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      
      {message && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{message}</span>
        </div>
      )}
      
      <p className="text-gray-600 mb-6">
        We've sent a verification email to <strong>{currentUser?.email}</strong>.<br />
        Please check your inbox and click the verification link to activate your account.
      </p>
      
      <button
        onClick={handleResendVerification}
        disabled={loading || countdown > 0}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Sending...' : 
         countdown > 0 ? `Resend in ${countdown}s` : 
         'Resend verification email'}
      </button>
      
      <div className="mt-6">
        <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
          Back to login
        </Link>
      </div>
    </div>
  );
};

export default VerifyEmail;