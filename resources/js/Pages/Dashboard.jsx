import React, { useState } from 'react';
import Navbar from './Components/Navbar'; 
import '../../css/dashboard.css'; 

export default function Dashboard({ customers, albums }) {
    const userCount = customers ? customers : 0;
    const albumCount = albums ? albums : 0;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white px-4 py-8">
            <Navbar />

            <div className="mx-auto mt-8 p-4">
                <h1 className="text-4xl font-bold text-white glow-text mb-6 text-center">
                    Dashboard
                </h1>

                 <div className="d-flex flex-row justify-center items-center flex-wrap gap-6 mt-5">
                    <div className="user-count-card mx-3">
                        <h2 className="card-title">Total Users</h2>
                        <p className="card-count">{userCount}</p>
                    </div>

                    <div className="user-count-card mx-3">
                        <h2 className="card-title">Total Albums</h2>
                        <p className="card-count">{albumCount}</p>
                    </div>

                    <div className="user-count-card mx-3">
                        <h2 className="card-title">Total Album Shared</h2>
                        <p className="card-count">{albumCount}</p>
                    </div>

                    
                    <div className="user-count-card mx-3">
                        <h2 className="card-title">Total Images</h2>
                        <p className="card-count">{albumCount}</p>
                    </div>

                    
                    <div className="user-count-card mx-3 mt-3">
                        <h2 className="card-title">Total Images Shared</h2>
                        <p className="card-count">{albumCount}</p>
                    </div>

                    <div className="user-count-card mx-3 mt-3">
                        <h2 className="card-title">Request Pending</h2>
                        <p className="card-count">{albumCount}</p>
                    </div>

                </div>

            </div>
        </div>
    );
}
