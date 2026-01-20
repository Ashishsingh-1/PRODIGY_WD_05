import React, { useState, useRef } from 'react';
import { createPost } from '../services/api';
import toast from 'react-hot-toast'; 
import { FaPaperPlane, FaImage, FaVideo, FaTimes, FaCloudUploadAlt } from 'react-icons/fa';

const CreatePost = ({ refreshPosts }) => {
  const [description, setDescription] = useState('');
  const [media, setMedia] = useState(''); // Image or Video Data
  const [mediaType, setMediaType] = useState(''); // 'image' or 'video'
  const [loading, setLoading] = useState(false);
  
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);
  const user = JSON.parse(localStorage.getItem('user'));

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check size (Video < 50MB limit logic check in frontend if needed)
    if (file.size > 50 * 1024 * 1024) return toast.error("File too large! Max 50MB.");

    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    if (file.type.startsWith('video/')) {
        setMediaType('video');
    } else {
        setMediaType('image');
    }

    reader.onloadend = () => {
        setMedia(reader.result);
    };
  };

  const handleTextChange = (e) => {
    setDescription(e.target.value);
    e.target.style.height = 'inherit';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleSubmit = async () => {
    if (!description.trim() && !media) return toast.error("Post cannot be empty!");

    const newPost = {
      username: user ? user.username : 'Anonymous',
      description,
      image: media // Backend me 'image' field hi use kar rahe hain (stores both base64)
    };

    try {
      setLoading(true);
      await createPost(newPost);
      toast.success('Posted successfully!');
      setDescription('');
      setMedia('');
      setMediaType('');
      if(textareaRef.current) textareaRef.current.style.height = 'auto';
      refreshPosts();
    } catch (error) {
      toast.error('Upload failed. File might be too large.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card create-post fade-in">
      <h3>Create Post ✍️</h3>
      
      <div className="input-group">
        <textarea 
          ref={textareaRef}
          className="input-field auto-resize"
          placeholder={`What's on your mind, ${user?.username}?`}
          rows="2"
          value={description}
          onChange={handleTextChange}
        />
      </div>

      <div className="image-input-section">
        {!media ? (
          <div className="upload-options">
            <div className="file-upload-box" onClick={() => fileInputRef.current.click()}>
              <div style={{display:'flex', gap:'10px'}}>
                <FaImage size={24} color="#10b981" />
                <FaVideo size={24} color="#ef4444" />
              </div>
              <span>Photo / Video</span>
              <input 
                type="file" 
                accept="image/*, video/*" 
                hidden 
                ref={fileInputRef} 
                onChange={handleFile} 
              />
            </div>
          </div>
        ) : (
          <div className="image-preview fade-in">
            {mediaType === 'video' || media.startsWith('data:video') ? (
                <video controls src={media} style={{width:'100%', borderRadius:'12px'}} />
            ) : (
                <img src={media} alt="Preview" />
            )}
            <button className="close-preview" onClick={() => { setMedia(''); if(fileInputRef.current) fileInputRef.current.value='' }}>
              <FaTimes />
            </button>
          </div>
        )}
      </div>

      <div style={{textAlign: 'right', marginTop: '15px'}}>
        <button onClick={handleSubmit} disabled={loading} className="primary-btn pulse-on-hover">
          {loading ? 'Uploading...' : <><FaPaperPlane /> Post</>}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;