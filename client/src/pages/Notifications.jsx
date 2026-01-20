import React from 'react';
import { FaHeart, FaComment, FaUserPlus } from 'react-icons/fa';

const Notifications = () => {
  // Fake Data for UI
  const notifications = [
    { id: 1, type: 'like', user: 'jessica_xo', text: 'liked your post.', time: '2m ago' },
    { id: 2, type: 'comment', user: 'david_code', text: 'commented: "Amazing work! 🔥"', time: '1h ago' },
    { id: 3, type: 'follow', user: 'design_daily', text: 'started following you.', time: '5h ago' },
    { id: 4, type: 'like', user: 'mike_tyson', text: 'liked your post.', time: '1d ago' },
  ];

  const getIcon = (type) => {
    switch(type) {
      case 'like': return <div className="notif-icon-box bg-like"><FaHeart /></div>;
      case 'comment': return <div className="notif-icon-box bg-comment"><FaComment /></div>;
      case 'follow': return <div className="notif-icon-box bg-follow"><FaUserPlus /></div>;
      default: return null;
    }
  };

  return (
    <div className="fade-in" style={{maxWidth: '600px'}}>
      <h2 style={{marginBottom: '25px'}}>Notifications</h2>

      <div className="notif-list">
        {notifications.map((notif) => (
          <div key={notif.id} className="notif-item">
            {getIcon(notif.type)}
            <div className="notif-content">
              <p><strong>{notif.user}</strong> {notif.text}</p>
              <span>{notif.type === 'comment' ? 'Replied to your post' : 'New interaction'}</span>
            </div>
            <div className="notif-time">{notif.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;