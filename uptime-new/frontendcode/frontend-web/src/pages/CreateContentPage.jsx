import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { contentService } from '../services/apiClient';

const CreateContentPage = () => {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'image',
    accessLevel: 'subscription',
    tier: 'basic',
    category: 'other',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    setFormData((prev) => ({
      ...prev,
      type: selectedFile.type.startsWith('video') ? 'video' : 'image',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = new FormData();

      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('type', formData.type);
      data.append('accessLevel', formData.accessLevel);
      data.append('tier', formData.tier);
      data.append('category', formData.category);
      data.append('file', file);

      await contentService.createContent(data);

      navigate('/content');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload content');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Publish New Content
      </h1>

      {error && (
        <div className="mb-4 text-red-600 bg-red-50 p-3 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="mt-1 block w-full border p-2 rounded-md"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="mt-1 block w-full border p-2 rounded-md"
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Upload File (Device)
          </label>

          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            required
            className="mt-1 block w-full border p-2 rounded-md"
          />
        </div>

        {file && (
          <div className="text-sm text-green-600">
            Selected: {file.name}
          </div>
        )}

        {/* Type + Category */}
        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="mt-1 block w-full border p-2 rounded-md"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="mt-1 block w-full border p-2 rounded-md"
            >
              <option value="fitness">Fitness</option>
              <option value="lifestyle">Lifestyle</option>
              <option value="music">Music</option>
              <option value="art">Art</option>
              <option value="education">Education</option>
              <option value="entertainment">Entertainment</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        {/* Access */}
        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Access Level
            </label>
            <select
              name="accessLevel"
              value={formData.accessLevel}
              onChange={handleChange}
              className="mt-1 block w-full border p-2 rounded-md"
            >
              <option value="subscription">Subscription</option>
              <option value="tiered">Tiered</option>
              <option value="exclusive">Exclusive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tier
            </label>
            <select
              name="tier"
              value={formData.tier}
              onChange={handleChange}
              className="mt-1 block w-full border p-2 rounded-md"
            >
              <option value="basic">Basic</option>
              <option value="premium">Premium</option>
              <option value="vip">VIP</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Publish Content'}
        </button>

      </form>
    </div>
  );
};

export default CreateContentPage;