import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { contentService } from '../services/apiClient';

const ContentViewPage = () => {
  const { id } = useParams();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await contentService.getContentById(id);
        setContent(response.data.data);
      } catch (err) {
        console.error('Failed to fetch content', err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [id]);

  const handleLike = async () => {
    try {
      await contentService.likeContent(id);
      setContent({ ...content, likes: content.likes + 1 });
    } catch (err) {
      console.error('Failed to like', err);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const res = await contentService.addComment(id, commentText);
      setContent({ ...content, comments: res.data.data });
      setCommentText('');
    } catch (err) {
      console.error('Failed to comment', err);
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!content) return <div className="text-center py-10">Content not found.</div>;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {content.type === 'image' ? (
          <img src={content.mediaUrl} alt={content.title} className="w-full h-auto max-h-96 object-contain bg-gray-100" />
        ) : (
          <video src={content.mediaUrl} controls className="w-full h-auto max-h-96 bg-black" />
        )}
        
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{content.title}</h1>
              <p className="text-gray-500 mt-1">By {content.creator?.username || 'Unknown'}</p>
            </div>
            <button onClick={handleLike} className="flex items-center text-rose-500 hover:text-rose-600 transition-colors">
              <svg className="w-6 h-6 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
              {content.likes}
            </button>
          </div>
          
          <p className="mt-4 text-gray-700 whitespace-pre-wrap">{content.description}</p>
          <div className="mt-4 flex gap-2">
            <span className="px-2 py-1 bg-gray-100 text-xs rounded text-gray-600">{content.category}</span>
            <span className="px-2 py-1 bg-indigo-50 text-xs rounded text-indigo-600">{content.tier} tier</span>
            <span className="px-2 py-1 bg-gray-100 text-xs rounded text-gray-600">{content.views} views</span>
          </div>
        </div>

        <div className="border-t border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Comments ({content.comments?.length || 0})</h3>
          
          <form onSubmit={handleComment} className="mb-6 flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            />
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Post</button>
          </form>

          <div className="space-y-4">
            {content.comments?.map((comment, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded">
                <p className="text-sm font-medium text-gray-900">{comment.user?.username || 'User'}</p>
                <p className="text-sm text-gray-600 mt-1">{comment.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentViewPage;
