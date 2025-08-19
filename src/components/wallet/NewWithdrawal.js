import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowPathIcon,
  ArrowLeftIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';

const NewWithdrawal = () => {
  const [walletBalance, setWalletBalance] = useState(0);
  const [formData, setFormData] = useState({
    amount: '',
    payment_method: 'mpesa',
    payment_details: ''
  });
  const [loading, setLoading] = useState(false);
  const [fetchingBalance, setFetchingBalance] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWalletBalance();
  }, []);

  const fetchWalletBalance = async () => {
    setFetchingBalance(true);
    try {
      const response = await axios.get('/api/wallet/balance');
      setWalletBalance(response.data.balance);
      setFetchingBalance(false);
    } catch (err) {
      setError('Failed to load wallet balance. Please try again later.');
      setFetchingBalance(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate amount
    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      setLoading(false);
      return;
    }

    if (amount > walletBalance) {
      setError('Withdrawal amount cannot exceed your wallet balance.');
      setLoading(false);
      return;
    }

    // Validate minimum withdrawal amount (assuming 100 KES is minimum)
    if (amount < 100) {
      setError('Minimum withdrawal amount is 100 KES.');
      setLoading(false);
      return;
    }

    // Validate payment details
    if (!formData.payment_details) {
      setError('Please enter your payment details.');
      setLoading(false);
      return;
    }

    try {
      await axios.post('/api/withdrawals', formData);
      setSuccess(true);
      setLoading(false);
      // Redirect after a short delay
      setTimeout(() => {
        navigate('/withdrawals');
      }, 2000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to process withdrawal request. Please try again later.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={() => navigate('/withdrawals')}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Back to Withdrawals
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Request Withdrawal</h1>
        <p className="text-gray-600">Withdraw funds from your wallet</p>
      </div>

      {fetchingBalance ? (
        <div className="flex justify-center items-center h-32">
          <ArrowPathIcon className="h-8 w-8 text-primary-500 animate-spin" />
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:p-6">
            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded relative" role="alert">
                <span className="block sm:inline">Withdrawal request submitted successfully!</span>
              </div>
            )}

            <div className="mb-6 p-4 bg-gray-50 rounded-md">
              <div className="flex items-center">
                <ExclamationCircleIcon className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm text-gray-600">Available Balance: <span className="font-semibold">{formatCurrency(walletBalance)}</span></span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
                    Amount (KES)
                  </label>
                  <div className="mt-1">
                    <input
                      type="number"
                      name="amount"
                      id="amount"
                      className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      placeholder="Enter amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      min="100"
                      max={walletBalance}
                      step="1"
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500">Minimum withdrawal: 100 KES</p>
                </div>

                <div>
                  <label htmlFor="payment_method" className="block text-sm font-medium text-gray-700">
                    Payment Method
                  </label>
                  <div className="mt-1">
                    <select
                      id="payment_method"
                      name="payment_method"
                      className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      value={formData.payment_method}
                      onChange={handleChange}
                      required
                    >
                      <option value="mpesa">M-Pesa</option>
                      <option value="airtel_money">Airtel Money</option>
                      <option value="bank_transfer">Bank Transfer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="payment_details" className="block text-sm font-medium text-gray-700">
                    {formData.payment_method === 'mpesa' || formData.payment_method === 'airtel_money' 
                      ? 'Phone Number' 
                      : 'Bank Account Details'}
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="payment_details"
                      id="payment_details"
                      className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      placeholder={formData.payment_method === 'mpesa' || formData.payment_method === 'airtel_money' 
                        ? 'Enter phone number (e.g., 07XX XXX XXX)' 
                        : 'Enter bank account details'}
                      value={formData.payment_details}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.payment_method === 'mpesa' 
                      ? 'Enter your M-Pesa registered phone number' 
                      : formData.payment_method === 'airtel_money' 
                        ? 'Enter your Airtel Money registered phone number'
                        : 'Enter your bank name, account number, and account name'}
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading || success}
                    className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <ArrowPathIcon className="-ml-1 mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : success ? (
                      'Request Submitted'
                    ) : (
                      'Submit Withdrawal Request'
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewWithdrawal;