import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import {
  CurrencyDollarIcon,
  UserGroupIcon,
  BriefcaseIcon,
  ArrowTrendingUpIcon,
  ClockIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    wallet_balance: 0,
    total_earnings: 0,
    completed_missions: 0,
    referrals_count: 0,
    available_missions: 0
  });
  const [recentMissions, setRecentMissions] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch dashboard stats
        const statsResponse = await axios.get('/api/dashboard/stats');
        setStats(statsResponse.data);

        // Fetch recent missions
        const missionsResponse = await axios.get('/api/mission/history?limit=5');
        setRecentMissions(missionsResponse.data.missions);

        // Fetch recent transactions
        const transactionsResponse = await axios.get('/api/wallet?limit=5');
        setRecentTransactions(transactionsResponse.data.transactions);

        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {currentUser?.first_name}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                <CurrencyDollarIcon className="h-6 w-6 text-primary-600" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Wallet Balance</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{formatCurrency(stats.wallet_balance)}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/wallet" className="font-medium text-primary-600 hover:text-primary-500">
                View wallet
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                <BriefcaseIcon className="h-6 w-6 text-primary-600" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Completed Missions</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{stats.completed_missions}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/missions" className="font-medium text-primary-600 hover:text-primary-500">
                View missions
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                <UserGroupIcon className="h-6 w-6 text-primary-600" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Referrals</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{stats.referrals_count}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/referrals" className="font-medium text-primary-600 hover:text-primary-500">
                View referrals
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Membership Status */}
      <div className="bg-white shadow rounded-lg mb-8">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Membership Status</h3>
          <div className="mt-5">
            <div className="rounded-md bg-primary-50 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <ArrowTrendingUpIcon className="h-5 w-5 text-primary-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-primary-800">
                    {currentUser?.membership?.tier?.name || 'No Membership'}
                  </h3>
                  <div className="mt-2 text-sm text-primary-700">
                    <p>
                      {currentUser?.membership?.tier?.name 
                        ? `Your membership expires on ${formatDate(currentUser?.membership?.expiry_date)}` 
                        : 'You don\'t have an active membership. Upgrade to access more missions and earn more!'}
                    </p>
                  </div>
                  <div className="mt-4">
                    <div className="-mx-2 -my-1.5 flex">
                      <Link
                        to="/membership"
                        className="px-3 py-1.5 rounded-md text-sm font-medium bg-primary-100 text-primary-800 hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      >
                        {currentUser?.membership?.tier?.name ? 'Manage membership' : 'Upgrade now'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Recent Missions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Missions</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">Your latest completed missions</p>
          </div>
          <div className="border-t border-gray-200">
            <div className="overflow-hidden">
              <ul className="divide-y divide-gray-200">
                {recentMissions.length > 0 ? (
                  recentMissions.map((mission) => (
                    <li key={mission.id} className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 bg-primary-100 rounded-md p-2">
                            <BriefcaseIcon className="h-5 w-5 text-primary-600" aria-hidden="true" />
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-900">{mission.mission.title}</p>
                            <p className="text-sm text-gray-500">{formatDate(mission.completed_at)}</p>
                          </div>
                        </div>
                        <div className="text-sm font-medium text-primary-600">
                          {formatCurrency(mission.mission.reward)}
                        </div>
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-5 sm:px-6 text-center text-gray-500">
                    No missions completed yet
                  </li>
                )}
              </ul>
            </div>
            <div className="bg-gray-50 px-4 py-4 sm:px-6">
              <div className="text-sm">
                <Link to="/missions" className="font-medium text-primary-600 hover:text-primary-500">
                  View all missions
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Transactions</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">Your latest wallet activities</p>
          </div>
          <div className="border-t border-gray-200">
            <div className="overflow-hidden">
              <ul className="divide-y divide-gray-200">
                {recentTransactions.length > 0 ? (
                  recentTransactions.map((transaction) => (
                    <li key={transaction.id} className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 bg-primary-100 rounded-md p-2">
                            <ClockIcon className="h-5 w-5 text-primary-600" aria-hidden="true" />
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-900">{transaction.description}</p>
                            <p className="text-sm text-gray-500">{formatDate(transaction.created_at)}</p>
                          </div>
                        </div>
                        <div className={`text-sm font-medium ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                        </div>
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-5 sm:px-6 text-center text-gray-500">
                    No transactions yet
                  </li>
                )}
              </ul>
            </div>
            <div className="bg-gray-50 px-4 py-4 sm:px-6">
              <div className="text-sm">
                <Link to="/wallet" className="font-medium text-primary-600 hover:text-primary-500">
                  View all transactions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;