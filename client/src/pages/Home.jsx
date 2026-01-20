import React, { useEffect, useState } from 'react';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import { fetchPosts } from '../services/api';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { FaSearch } from 'react-icons/fa';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadPosts = async () => {
    try {
      const { data } = await fetchPosts();
      setPosts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadPosts(); }, []);

  return (
    <div className="home-container fade-in">
      
      {/* Search Bar with Icon */}
      <div className="search-container">
        <FaSearch style={{position: 'absolute', top: '18px', left: '20px', color: '#94a3b8'}} />
        <input 
          type="text" 
          placeholder="Search for vibes, people, or tags..." 
          className="search-input"
          style={{paddingLeft: '50px'}} // Space for icon
        />
      </div>

      {/* Create Post Area */}
      <div style={{marginBottom: '40px'}}>
        <CreatePost refreshPosts={loadPosts} />
      </div>

      {/* Content Feed */}
      <h3 style={{marginBottom: '20px', fontWeight: '800', color: '#1e293b'}}>Latest Vibes</h3>
      
      <div className="feed-grid">
        {loading ? (
          <>
            <Skeleton height={350} borderRadius={20} />
            <Skeleton height={350} borderRadius={20} />
          </>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} refreshPosts={loadPosts} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;