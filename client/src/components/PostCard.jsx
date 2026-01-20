import React, { useState } from 'react';
import { likePost, commentPost, deletePost } from '../services/api'; // Remove updatePost for brevity if not used, or keep it
import { timeAgo } from '../utils/dateUtils';
import toast from 'react-hot-toast';
import { FaHeart, FaRegComment, FaTrash } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const PostCard = ({ post, refreshPosts }) => {
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));
  const isMyPost = user?.username === post.username;

  // Determine Media Type
  const isVideo = post.image && post.image.startsWith('data:video');

  const handleLike = async () => {
    await likePost(post._id);
    refreshPosts();
  };

  const handleDoubleTap = async () => {
    setShowHeartOverlay(true);
    setTimeout(() => setShowHeartOverlay(false), 800);
    await handleLike();
  };

  const handleDelete = async () => {
    if(!window.confirm("Delete this post?")) return;
    try {
      await deletePost(post._id);
      toast.success("Post deleted!");
      refreshPosts();
    } catch (err) { toast.error("Error deleting"); }
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    await commentPost(post._id, comment);
    setComment('');
    refreshPosts();
  };

  return (
    <motion.div 
      className="card post-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="post-header" style={{justifyContent: 'space-between'}}>
        <div style={{display:'flex', alignItems:'center'}}>
          <div className="avatar">{post.username[0].toUpperCase()}</div>
          <div className="user-info">
            <h4>@{post.username}</h4>
            <span>{timeAgo(post.createdAt)}</span>
          </div>
        </div>
        {isMyPost && (
            <button onClick={handleDelete} className="icon-btn delete-btn"><FaTrash /></button>
        )}
      </div>

      <p className="post-desc">{post.description}</p>
      
      {/* --- MEDIA RENDERING (IMAGE OR VIDEO) --- */}
      {post.image && (
        <div className="post-image-container" onDoubleClick={handleDoubleTap}>
          {isVideo ? (
             <video controls src={post.image} className="post-video" style={{width:'100%', borderRadius:'12px'}} />
          ) : (
             <img src={post.image} alt="Post" className="post-image" />
          )}

          {/* Double Tap Heart */}
          <AnimatePresence>
            {showHeartOverlay && (
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="heart-overlay"
              >
                <FaHeart color="white" size={80} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
      
      <div className="actions">
        <motion.button className="icon-btn action-pill" onClick={handleLike} whileTap={{ scale: 0.9 }}>
          <FaHeart color={post.likes > 0 ? "#e11d48" : "gray"} /> 
          <span>{post.likes || 0}</span>
        </motion.button>
        
        <button className="icon-btn action-pill" onClick={() => setShowComments(!showComments)}>
          <FaRegComment /> 
          <span>{post.comments.length}</span>
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
             {post.comments.map((c, i) => (
               <div key={i} className="comment-bubble">
                 <strong>{c.user}:</strong> {c.text}
               </div>
             ))}
          </div>
          <div className="comment-box-wrapper">
             <input className="comment-input" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Add a comment..." />
             <button onClick={handleComment} className="send-btn">Post</button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PostCard;