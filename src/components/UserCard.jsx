import React from 'react';

const UserCard = ({ user }) => {
    return (
        <div style={cardStyle}>
            <div style={avatarCircle}>
                {/* Placeholder avatar logic */}
                <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                    alt="avatar"
                    style={{ width: '100%', borderRadius: '50%' }}
                />
            </div>

            <h2 style={{ fontSize: '1.2rem', margin: '10px 0' }}>{user.name}</h2>

            <div style={infoContainer}>
                <p><strong>Job Title:</strong> Developer</p>
                <p><strong>Department:</strong> {user.company.bs}</p>
                <p><strong>Office Phone:</strong> {user.phone}</p>
                <p><strong>Mobile:</strong> {user.phone}</p>
                <p><strong>Email:</strong> {user.email}</p>
            </div>
        </div>
    );
};

const cardStyle = {
    background: '#f1f1f1',
    borderRadius: '15px',
    padding: '20px',
    textAlign: 'center',
    fontFamily: 'sans-serif',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
};

const avatarCircle = {
    width: '100px',
    height: '100px',
    backgroundColor: '#e91e63',
    borderRadius: '50%',
    margin: '0 auto 15px',
    overflow: 'hidden',
    border: '4px solid white'
};

const infoContainer = {
    textAlign: 'left',
    fontSize: '0.9rem',
    lineHeight: '1.6',
    marginTop: '15px'
};

export default UserCard;