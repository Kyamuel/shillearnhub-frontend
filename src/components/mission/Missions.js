import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import {
  BriefcaseIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Missions = () => {
  const { currentUser } = useAuth();
  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    completed_today: 0,
    daily_limit: 0,
    remaining: 0
  });

  useEffect(() => {
    const fetchMissions = async () => {
      try {
        const response = await axios.get('/api/mission');
        setMissions(response.data.missions);
        setStats({
          completed_today: response.data.completed_today,
          daily_limit: response.data.daily_limit,
          remaining: response.data.daily_limit - response.data.completed_today
        });
        setLoading(false);
      } catch (err) {
        setError('Failed to load missions. Please try again later.');
        setLoading(false);
      }
    };

    fetchMissions();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 2
    }).format(amount);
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
        <h1 className="text-2xl font-bold text-gray-900">Missions</h1>
        <p className="text-gray-600">Complete missions to earn rewards</p>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {/* Mission Stats */}
      <div className="bg-white shadow rounded-lg mb-8">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Mission Status</h3>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="bg-primary-50 overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                    <CheckCircleIcon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Completed Today</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{stats.completed_today}</div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary-50 overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                    <ClockIcon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Daily Limit</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{stats.daily_limit}</div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary-50 overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                    <BriefcaseIcon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Remaining Today</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{stats.remaining}</div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Available Missions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Available Missions</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            {stats.remaining > 0 
              ? `You can complete ${stats.remaining} more mission${stats.remaining !== 1 ? 's' : ''} today` 
              : 'You have reached your daily mission limit'}
          </p>
        </div>

        {stats.remaining === 0 && (
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <div className="rounded-md bg-yellow-50 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <ExclamationCircleIcon className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">Daily limit reached</h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>You've completed all your available missions for today. Come back tomorrow for more!</p>
                  </div>
                  <div className="mt-4">
                    <div className="-mx-2 -my-1.5 flex">
                      <Link
                        to="/membership"
                        className="px-3 py-1.5 rounded-md text-sm font-medium bg-yellow-100 text-yellow-800 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                      >
                        Upgrade membership for more missions
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="border-t border-gray-200">
          <div className="overflow-hidden">
            {missions.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {missions.map((mission) => (
                  <li key={mission.id} className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 bg-primary-100 rounded-md p-3">
                          <BriefcaseIcon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium text-gray-900">{mission.title}</h4>
                          <p className="text-sm text-gray-500">{mission.description}</p>
                          <div className="mt-2 flex items-center text-sm text-gray-500">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                              {mission.type}
                            </span>
                            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {formatCurrency(mission.reward)}
                            </span>
                            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              {mission.estimated_time} min
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Link
                          to={`/missions/${mission.id}`}
                          className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${stats.remaining > 0 ? 'bg-primary-600 hover:bg-primary-700' : 'bg-gray-400 cursor-not-allowed'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500`}
                          disabled={stats.remaining === 0}
                        >
                          Start Mission
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-5 sm:px-6 text-center text-gray-500">
                No missions available at the moment. Please check back later.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mission History Link */}
      <div className="mt-6 text-right">
        <Link
          to="/missions/history"
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          View Mission History
        </Link>
      </div>
    </div>
  );
};

export default Missions;