import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import { fetchPosts } from '../services/api';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { FaHashtag } from 'react-icons/fa';

const categories = ["Trending", "Art", "Technology", "Lifestyle", "Music", "Photography", "Travel"];

const Explore = () => {
  const [activeTab, setActiveTab] = useState("Trending");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const { data } = await fetchPosts();
        // Posts ko random order mein dikhane ke liye (Explore feel)
        setPosts(data.sort(() => Math.random() - 0.5)); 
      } catch (err) { console.error(err); } 
      finally { setLoading(false); }
    };
    loadPosts();
  }, [activeTab]);

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{marginBottom: '20px'}}>
        <h2 style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <FaHashtag color="var(--primary)" /> Explore
        </h2>
        <p style={{color:'var(--text-muted)'}}>Discover trending content worldwide.</p>
      </div>

      {/* Category Chips */}
      <div className="category-bar">
        {categories.map((cat) => (
          <div 
            key={cat} 
            className={`category-chip ${activeTab === cat ? 'active' : ''}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Grid Feed */}
      <div className="feed-grid">
        {loading ? (
          <>
            <Skeleton height={300} borderRadius={20} />
            <Skeleton height={300} borderRadius={20} />
          </>
        ) : (
          posts.map(post => <PostCard key={post._id} post={post} refreshPosts={()=>{}} />)
        )}
      </div>
    </div>
  );
};

export default Explore;