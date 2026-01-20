import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { fetchPosts } from '../services/api';
import { FaUserCircle } from 'react-icons/fa';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const Profile = () => {
  const { username } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadPosts = async () => {
    try {
      const { data } = await fetchPosts();
      const userPosts = data.filter(post => post.username === username);
      setPosts(userPosts);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [username]);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        
        <div className="card fade-in" style={{textAlign: 'center', padding: '40px'}}>
          <FaUserCircle size={100} color="var(--primary)" style={{marginBottom: '20px'}} />
          <h2 style={{margin: '5px 0', fontSize: '2rem'}}>{username}</h2>
          <p style={{color: 'var(--text-muted)', fontSize: '1.1rem'}}>Community Member</p>
          
          <div style={{display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '30px'}}>
            <div>
              <strong style={{fontSize: '1.4rem'}}>{posts.length}</strong>
              <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>Posts</div>
            </div>
            <div>
              <strong style={{fontSize: '1.4rem'}}>1.2k</strong>
              <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>Followers</div>
            </div>
          </div>
        </div>

        <h3 style={{marginBottom: '20px', paddingLeft: '10px', fontSize: '1.3rem'}}>Recent Activity</h3>

        <div className="feed">
          {loading ? (
             <Skeleton height={250} style={{borderRadius: '20px'}} />
          ) : posts.length === 0 ? (
            // --- PROFILE EMPTY STATE WITH IMAGE ---
            <div className="empty-state fade-in">
               <img 
                src="https://cdni.iconscout.com/illustration/premium/thumb/folder-is-empty-illustration-download-in-svg-png-gif-file-formats--no-data-found-nothing-here-bored-man-pack-business-illustrations-4341416.png" 
                alt="Empty Profile" 
                className="empty-illustration"
                style={{width: '200px'}}
              />
              <h3>Nothing to see here yet.</h3>
              <p>{username} hasn't posted anything.</p>
            </div>
            // --------------------------------------
          ) : (
            posts.map((post) => (
              <PostCard key={post._id} post={post} refreshPosts={loadPosts} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;