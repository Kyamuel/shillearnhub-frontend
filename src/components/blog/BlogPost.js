import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowPathIcon, ArrowLeftIcon, CalendarIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/blog/posts/${slug}`);
      setPost(response.data);
      fetchRelatedPosts(response.data.category, response.data.id);
    } catch (err) {
      setError('Failed to load blog post. Please try again later.');
      setLoading(false);
    }
  };

  const fetchRelatedPosts = async (category, postId) => {
    try {
      const response = await axios.get(`/api/blog/posts/related?category=${category}&exclude=${postId}&limit=3`);
      setRelatedPosts(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to load related posts:', err);
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-KE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <ArrowPathIcon className="h-8 w-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
        <div className="mt-6">
          <button
            onClick={() => navigate('/blog')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Blog post not found</h2>
          <p className="mt-2 text-gray-600">The blog post you're looking for doesn't exist or has been removed.</p>
          <div className="mt-6">
            <Link
              to="/blog"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Back button */}
          <div className="mt-6 mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-500"
            >
              <ArrowLeftIcon className="-ml-1 mr-1 h-5 w-5 text-primary-500" aria-hidden="true" />
              Back to Blog
            </Link>
          </div>

          {/* Post header */}
          <div className="mb-8">
            <div className="inline-block">
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-primary-100 text-primary-800 capitalize">
                {post.category}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">{post.title}</h1>
            <div className="mt-4 flex items-center space-x-4 text-gray-500">
              <div className="flex items-center">
                <UserIcon className="h-4 w-4 mr-1" aria-hidden="true" />
                <span>{post.author.name}</span>
              </div>
              <div className="flex items-center">
                <CalendarIcon className="h-4 w-4 mr-1" aria-hidden="true" />
                <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
              </div>
              <div className="flex items-center">
                <ClockIcon className="h-4 w-4 mr-1" aria-hidden="true" />
                <span>{post.read_time || '5 min'} read</span>
              </div>
            </div>
          </div>

          {/* Featured image */}
          {post.image_url && (
            <div className="mb-8">
              <img
                className="w-full h-auto rounded-lg shadow-lg object-cover"
                src={post.image_url}
                alt={post.title}
              />
            </div>
          )}

          {/* Post content */}
          <div className="prose prose-primary prose-lg text-gray-500 mx-auto mb-12">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          {/* Author bio */}
          {post.author && (
            <div className="bg-gray-50 rounded-lg p-6 mb-12">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {post.author.avatar_url ? (
                    <img
                      className="h-12 w-12 rounded-full"
                      src={post.author.avatar_url}
                      alt={post.author.name}
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-primary-800 font-medium text-lg">
                        {post.author.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{post.author.name}</h3>
                  {post.author.bio && (
                    <p className="text-sm text-gray-500">{post.author.bio}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Posts</h2>
              <div className="grid gap-8 md:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <div key={relatedPost.id} className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                    <div className="flex-shrink-0">
                      <img
                        className="h-48 w-full object-cover"
                        src={relatedPost.image_url || '/images/blog-placeholder.jpg'}
                        alt={relatedPost.title}
                      />
                    </div>
                    <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-primary-600 capitalize">
                          {relatedPost.category}
                        </p>
                        <Link to={`/blog/${relatedPost.slug}`} className="block mt-2">
                          <p className="text-xl font-semibold text-gray-900">{relatedPost.title}</p>
                          <p className="mt-3 text-base text-gray-500">
                            {truncateText(relatedPost.excerpt || relatedPost.content)}
                          </p>
                        </Link>
                      </div>
                      <div className="mt-6 flex items-center">
                        <div className="flex-shrink-0">
                          <span className="sr-only">{relatedPost.author.name}</span>
                          <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                            <span className="text-primary-800 font-medium text-sm">
                              {relatedPost.author.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{relatedPost.author.name}</p>
                          <div className="flex space-x-1 text-sm text-gray-500">
                            <time dateTime={relatedPost.published_at}>{formatDate(relatedPost.published_at)}</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogPost;