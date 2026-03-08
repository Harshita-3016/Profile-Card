import React from 'react';
import './ProfileCard.css';
import profileImg from './assets/profile.png';

const ProfileCard = () => {
    return (
        <div className="card-container">
            <div className="card">
                <div className="image-wrapper">
                    <img src={profileImg} alt="Profile" className="profile-image" />
                </div>
                <div className="info-container">
                    <h1 className="name">Arjun Sharma</h1>
                    <p className="designation">Lead Software Architect @ Bengaluru</p>
                    <div className="divider"></div>
                    <p className="bio">
                        Crafting scalable solutions for India's digital future. Expert in building Bharat-scale applications using React,
                        Microservices, and Cloud Native technologies.
                    </p>
                    <div className="stats">
                        <div className="stat-item">
                            <span className="stat-value">100+</span>
                            <span className="stat-label">Sprints</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">10yrs</span>
                            <span className="stat-label">Experience</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">18k</span>
                            <span className="stat-label">GitHub Stars</span>
                        </div>
                    </div>
                    <button className="contact-btn">Connect with Arjun</button>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;
