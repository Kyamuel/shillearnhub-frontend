import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import {
  BriefcaseIcon,
  ArrowPathIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

const MissionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [mission, setMission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    proof: '',
    screenshot: null,
    link: ''
  });

  useEffect(() => {
    const fetchMission = async () => {
      try {
        const response = await axios.get(`/api/mission/${id}`);
        setMission(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load mission details. Please try again later.');
        setLoading(false);
      }
    };

    fetchMission();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      screenshot: e.target.files[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const data = new FormData();
    data.append('proof', formData.proof);
    if (formData.screenshot) {
      data.append('screenshot', formData.screenshot);
    }
    if (formData.link) {
      data.append('link', formData.link);
    }

    try {
      await axios.post(`/api/mission/${id}/complete`, data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/missions');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete mission. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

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

  if (!mission) {
    return (
      <div className="text-center py-12">
        <ExclamationCircleIcon className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">Mission not found</h3>
        <p className="mt-2 text-sm text-gray-500">The mission you're looking for doesn't exist or has been removed.</p>
        <div className="mt-6">
          <Link
            to="/missions"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            Back to Missions
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="text-center py-12">
        <CheckCircleIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">Mission Completed!</h3>
        <p className="mt-2 text-sm text-gray-500">
          Congratulations! You've successfully completed the mission and earned {formatCurrency(mission.reward)}.
        </p>
        <div className="mt-6">
          <Link
            to="/missions"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            Back to Missions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link
            to="/missions"
            className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            <ArrowLeftIcon className="-ml-1 mr-1 h-5 w-5" aria-hidden="true" />
            Back to Missions
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">{mission.title}</h1>
        </div>
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
            {mission.type}
          </span>
          <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
            {formatCurrency(mission.reward)}
          </span>
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {/* Mission Details */}
      <div className="bg-white shadow rounded-lg mb-8">
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Mission Details</h3>
              <p className="text-gray-600 mb-6">{mission.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center">
                  <ClockIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">{mission.estimated_time} minutes</span>
                </div>
                <div className="flex items-center">
                  <CurrencyDollarIcon className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">{formatCurrency(mission.reward)}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="text-md font-medium text-gray-900 mb-2">Requirements</h4>
                <ul className="list-disc pl-5 text-sm text-gray-600">
                  {mission.requirements.map((req, index) => (
                    <li key={index} className="mb-1">{req}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Complete Mission</h3>
              
              {mission.already_completed ? (
                <div className="rounded-md bg-yellow-50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <ExclamationCircleIcon className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Already completed</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>You've already completed this mission today. Please check back tomorrow!</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : mission.daily_limit_reached ? (
                <div className="rounded-md bg-yellow-50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <ExclamationCircleIcon className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Daily limit reached</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>You've reached your daily mission limit. Please check back tomorrow!</p>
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
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="proof" className="block text-sm font-medium text-gray-700">
                      Proof of Completion
                    </label>
                    <div className="mt-1">
                      <textarea
                        id="proof"
                        name="proof"
                        rows={4}
                        required
                        value={formData.proof}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="Describe how you completed the mission..."
                      />
                    </div>
                  </div>

                  {mission.type === 'social' && (
                    <div>
                      <label htmlFor="link" className="block text-sm font-medium text-gray-700">
                        Social Media Link
                      </label>
                      <div className="mt-1">
                        <input
                          type="url"
                          name="link"
                          id="link"
                          value={formData.link}
                          onChange={handleChange}
                          className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                          placeholder="https://twitter.com/your_post"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="screenshot" className="block text-sm font-medium text-gray-700">
                      Screenshot (Optional)
                    </label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                      <div className="space-y-1 text-center">
                        <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600">
                          <label
                            htmlFor="screenshot"
                            className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                          >
                            <span>Upload a file</span>
                            <input
                              id="screenshot"
                              name="screenshot"
                              type="file"
                              className="sr-only"
                              onChange={handleFileChange}
                              accept="image/*"
                            />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        {formData.screenshot && (
                          <p className="text-xs text-green-500">
                            Selected: {formData.screenshot.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? 'Submitting...' : 'Submit Mission'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionDetail;