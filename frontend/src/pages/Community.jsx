/**
 * LeafGuard - Community Page
 * Built by Ezra
 */

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Community() {
  const { user }   = useAuth();
  const [posts,    setPosts]   = useState([]);
  const [content,  setContent] = useState('');
  const [loading,  setLoading] = useState(true);
  const [posting,  setPosting] = useState(false);

  const loadPosts = () => {
    api.get('/community')
      .then(res => setPosts(res.data.posts))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadPosts(); }, []);

  const handlePost = async () => {
    if (!content.trim()) return;
    setPosting(true);
    try {
      await api.post('/community', { content });
      setContent('');
      loadPosts();
    } catch (e) {
      console.error(e);
    } finally {
      setPosting(false);
    }
  };

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr);
    const mins = Math.floor(diff / 60000);
    if (mins < 60)  return `${mins}m ago`;
    if (mins < 1440) return `${Math.floor(mins/60)}h ago`;
    return `${Math.floor(mins/1440)}d ago`;
  };

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-dark">👥 Farmer Community</h1>
          <p className="text-gray-500 text-sm mt-1">Share tips and ask questions with fellow farmers</p>
        </div>

        {/* Post Box */}
        {user ? (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-green-100 mb-6">
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Share a farming tip, ask a question, or report a disease in your area..."
              rows={3}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-light"
            />
            <div className="flex justify-end mt-3">
              <button
                onClick={handlePost} disabled={posting || !content.trim()}
                className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition disabled:opacity-50"
              >
                {posting ? 'Posting...' : '📤 Post'}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-primary-lighter rounded-2xl p-5 text-center mb-6 border border-primary-light">
            <p className="text-primary-dark text-sm font-medium">
              <a href="/login" className="underline font-bold">Sign in</a> to join the conversation and share tips with other farmers.
            </p>
          </div>
        )}

        {/* Posts List */}
        {loading ? (
          <div className="flex justify-center py-12"><div className="spinner" /></div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="text-5xl mb-3">💬</div>
            <p>No posts yet. Be the first to share!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map(post => (
              <div key={post.id} className="bg-white rounded-2xl p-5 shadow-sm border border-green-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                    {post.user_name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark text-sm">{post.user_name}</p>
                    <p className="text-xs text-gray-400">{timeAgo(post.created_at)}</p>
                  </div>
                  {post.plant_type && (
                    <span className="ml-auto text-xs bg-green-100 text-primary px-3 py-1 rounded-full">
                      🌿 {post.plant_type}
                    </span>
                  )}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{post.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
