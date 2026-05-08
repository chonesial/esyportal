import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contentService } from '../services/apiClient';

const ContentFeedPage = () => {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContents = async () => {
      try {
        const response = await contentService.getContents();
        setContents(response.data.data);
      } catch (err) {
        console.error('Failed to fetch contents', err);
      } finally {
        setLoading(false);
      }
    };
    fetchContents();
  }, []);

  if (loading) return <div className="text-center py-10">Loading feed...</div>;

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Content Feed</h1>
        <Link to="/content/create" className="px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700">
          Publish Content
        </Link>
      </div>
      
      {contents.length === 0 ? (
        <div className="text-center py-10 text-gray-500 bg-white rounded-lg shadow">No content available yet.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contents.map((content) => (
            <Link key={content._id} to={`/content/${content._id}`} className="block">
              <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
                {content.type === 'image' ? (
                  <img src={content.mediaUrl} alt={content.title} className="w-full h-48 object-cover bg-gray-100" />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">Video Content</span>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 truncate">{content.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">By {content.creator?.username || 'Unknown'}</p>
                  <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
                    <span className="px-2 py-1 bg-gray-100 rounded">{content.category}</span>
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded">{content.tier} tier</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContentFeedPage;
