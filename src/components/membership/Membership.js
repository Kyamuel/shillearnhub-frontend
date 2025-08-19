import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import {
  ArrowPathIcon,
  CheckIcon,
  XMarkIcon,
  SwitchHorizontalIcon
} from '@heroicons/react/24/outline';

const Membership = () => {
  const { currentUser, updateUser } = useAuth();
  const [membershipPlans, setMembershipPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [upgrading, setUpgrading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [paymentDetails, setPaymentDetails] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [billingType, setBillingType] = useState('monthly'); // 'monthly' or 'onetime'

  useEffect(() => {
    fetchMembershipPlans();
  }, []);

  const fetchMembershipPlans = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/membership/plans');
      setMembershipPlans(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load membership plans. Please try again later.');
      setLoading(false);
    }
  };

  const handleUpgrade = (plan) => {
    setSelectedPlan({
      ...plan,
      price: billingType === 'monthly' ? plan.monthly_price : plan.price
    });
    setUpgrading(true);
    setPaymentError('');
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setPaymentError('');
    
    if (!paymentDetails) {
      setPaymentError('Please enter your payment details.');
      return;
    }

    try {
      const response = await axios.post('/api/membership/upgrade', {
        plan_id: selectedPlan.id,
        payment_method: paymentMethod,
        payment_details: paymentDetails,
        billing_type: billingType
      });

      setPaymentSuccess(true);
      // Update user context with new membership info
      updateUser({
        ...currentUser,
        membership: {
          ...currentUser.membership,
          plan_name: selectedPlan.name,
          expires_at: response.data.expires_at
        }
      });

      // Reset form after successful payment
      setTimeout(() => {
        setUpgrading(false);
        setSelectedPlan(null);
        setPaymentMethod('mpesa');
        setPaymentDetails('');
        setPaymentSuccess(false);
      }, 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to process payment. Please try again.';
      setPaymentError(errorMessage);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-KE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <ArrowPathIcon className="h-8 w-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Membership</h1>
        <p className="text-gray-600">Manage your membership plan</p>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {/* Current Membership */}
      <div className="bg-white shadow rounded-lg overflow-hidden mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Current Membership</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Plan</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900">{currentUser?.membership?.plan_name || 'Free'}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Status</dt>
              <dd className="mt-1">
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                  Active
                </span>
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Daily Mission Limit</dt>
              <dd className="mt-1 text-sm text-gray-900">{currentUser?.membership?.daily_mission_limit || 1}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Expires On</dt>
              <dd className="mt-1 text-sm text-gray-900">{formatDate(currentUser?.membership?.expires_at) || 'Never'}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Membership Plans */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900">Available Plans</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Upgrade your membership to unlock more features
              </p>
            </div>
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setBillingType('monthly')}
                className={`px-4 py-2 text-sm font-medium rounded-md ${billingType === 'monthly' ? 'bg-white shadow' : 'text-gray-500'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingType('onetime')}
                className={`px-4 py-2 text-sm font-medium rounded-md ${billingType === 'onetime' ? 'bg-white shadow' : 'text-gray-500'}`}
              >
                One-time
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {membershipPlans.map((plan) => (
              <div key={plan.id} className="border rounded-lg overflow-hidden">
                <div className={`px-4 py-5 border-b ${plan.name === currentUser?.membership?.plan_name ? 'bg-primary-50 border-primary-100' : 'bg-white border-gray-200'}`}>
                  <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    {formatCurrency(billingType === 'monthly' ? (plan.monthly_price || plan.price * 0.15) : plan.price)} 
                    <span className="text-sm font-normal text-gray-500">
                      {billingType === 'monthly' ? '/ month' : '/ year'}
                    </span>
                  </p>
                </div>
                <div className="px-4 py-5">
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <CheckIcon className="h-5 w-5 text-green-500" aria-hidden="true" />
                      </div>
                      <p className="ml-3 text-sm text-gray-700">{plan.daily_mission_limit} daily missions</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <CheckIcon className="h-5 w-5 text-green-500" aria-hidden="true" />
                      </div>
                      <p className="ml-3 text-sm text-gray-700">{plan.referral_bonus_percentage}% referral bonus</p>
                    </li>
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0">
                          <CheckIcon className="h-5 w-5 text-green-500" aria-hidden="true" />
                        </div>
                        <p className="ml-3 text-sm text-gray-700">{feature}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleUpgrade(plan)}
                      disabled={plan.name === currentUser?.membership?.plan_name}
                      className={`w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${plan.name === currentUser?.membership?.plan_name
                        ? 'bg-gray-300 cursor-not-allowed'
                        : 'bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500'
                      }`}
                    >
                      {plan.name === currentUser?.membership?.plan_name ? 'Current Plan' : 'Upgrade'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {upgrading && selectedPlan && (
        <div className="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="absolute top-0 right-0 pt-4 pr-4">
                <button
                  type="button"
                  onClick={() => setUpgrading(false)}
                  className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  <span className="sr-only">Close</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                      Upgrade to {selectedPlan.name} Plan
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        You are about to upgrade to the {selectedPlan.name} plan for {formatCurrency(selectedPlan.price)} 
                        {billingType === 'monthly' ? 'per month' : 'for one year'}.
                      </p>
                    </div>

                    {paymentSuccess && (
                      <div className="mt-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">Payment successful! Your membership has been upgraded.</span>
                      </div>
                    )}

                    {paymentError && (
                      <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">{paymentError}</span>
                      </div>
                    )}

                    <form onSubmit={handlePaymentSubmit} className="mt-4">
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="payment_method" className="block text-sm font-medium text-gray-700">
                            Payment Method
                          </label>
                          <select
                            id="payment_method"
                            name="payment_method"
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            disabled={paymentSuccess}
                          >
                            <option value="mpesa">M-Pesa</option>
                            <option value="airtel_money">Airtel Money</option>
                            <option value="card">Credit/Debit Card</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="payment_details" className="block text-sm font-medium text-gray-700">
                            {paymentMethod === 'mpesa' || paymentMethod === 'airtel_money' 
                              ? 'Phone Number' 
                              : 'Card Details'}
                          </label>
                          <input
                            type="text"
                            name="payment_details"
                            id="payment_details"
                            className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                            placeholder={paymentMethod === 'mpesa' || paymentMethod === 'airtel_money' 
                              ? 'Enter phone number (e.g., 07XX XXX XXX)' 
                              : 'Enter card number'}
                            value={paymentDetails}
                            onChange={(e) => setPaymentDetails(e.target.value)}
                            disabled={paymentSuccess}
                            required
                          />
                        </div>
                      </div>

                      <div className="mt-5 sm:mt-6">
                        <button
                          type="submit"
                          disabled={paymentSuccess}
                          className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-primary-600 text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {paymentSuccess ? 'Payment Successful' : 'Complete Payment'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Membership;