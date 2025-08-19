import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowPathIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const WithdrawalDetail = () => {
  const { id } = useParams();
  const [withdrawal, setWithdrawal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchWithdrawalDetails();
  }, [id]);

  const fetchWithdrawalDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/withdrawals/${id}`);
      setWithdrawal(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load withdrawal details. Please try again later.');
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-KE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <ExclamationCircleIcon className="-ml-0.5 mr-1.5 h-4 w-4 text-yellow-400" />
            Pending
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircleIcon className="-ml-0.5 mr-1.5 h-4 w-4 text-green-400" />
            Completed
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircleIcon className="-ml-0.5 mr-1.5 h-4 w-4 text-red-400" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <ClockIcon className="-ml-0.5 mr-1.5 h-4 w-4 text-gray-400" />
            {status}
          </span>
        );
    }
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
        <button
          onClick={() => navigate('/withdrawals')}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Back to Withdrawals
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Withdrawal Details</h1>
        <p className="text-gray-600">View details of your withdrawal request</p>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {withdrawal && (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Withdrawal #{withdrawal.id}
              </h3>
              {getStatusBadge(withdrawal.status)}
            </div>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Amount</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">{formatCurrency(withdrawal.amount)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Date Requested</dt>
                <dd className="mt-1 text-sm text-gray-900">{formatDate(withdrawal.created_at)}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Payment Method</dt>
                <dd className="mt-1 text-sm text-gray-900">{withdrawal.payment_method}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Payment Details</dt>
                <dd className="mt-1 text-sm text-gray-900">{withdrawal.payment_details}</dd>
              </div>
              
              {withdrawal.processed_at && (
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Date Processed</dt>
                  <dd className="mt-1 text-sm text-gray-900">{formatDate(withdrawal.processed_at)}</dd>
                </div>
              )}
              
              {withdrawal.transaction_reference && (
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Transaction Reference</dt>
                  <dd className="mt-1 text-sm text-gray-900">{withdrawal.transaction_reference}</dd>
                </div>
              )}
              
              {withdrawal.notes && (
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Notes</dt>
                  <dd className="mt-1 text-sm text-gray-900 whitespace-pre-line">{withdrawal.notes}</dd>
                </div>
              )}
            </dl>

            {withdrawal.status === 'rejected' && (
              <div className="mt-6 p-4 bg-red-50 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <XCircleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Withdrawal Rejected</h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>{withdrawal.rejection_reason || 'No reason provided.'}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {withdrawal.status === 'pending' && (
              <div className="mt-6 p-4 bg-yellow-50 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <ClockIcon className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-yellow-800">Withdrawal Pending</h3>
                    <div className="mt-2 text-sm text-yellow-700">
                      <p>Your withdrawal request is being processed. This typically takes 1-3 business days.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {withdrawal.status === 'completed' && (
              <div className="mt-6 p-4 bg-green-50 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <CheckCircleIcon className="h-5 w-5 text-green-400" aria-hidden="true" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-green-800">Withdrawal Completed</h3>
                    <div className="mt-2 text-sm text-green-700">
                      <p>Your withdrawal has been processed successfully.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WithdrawalDetail;