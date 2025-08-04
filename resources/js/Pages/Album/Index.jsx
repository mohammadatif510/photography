import React from 'react';
import '../../../css/customer.css';
import Navbar from "../Components/Navbar";
import { Button } from 'react-bootstrap';

export default function Index({ customers }) {
   

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white px-4 py-8">
            <Navbar />

            <div className="mt-8">
                <div className="d-flex justify-content-center items-center mb-6">
                    <h1 className="text-4xl font-bold text-white glow-text" style={{ position: 'absolute' }}>
                        Album List
                    </h1>
                    <Button className="ml-4 add-customer-button">
                        Add Album
                    </Button>
                </div>

                <div className="mt-5 customer-table-wrapper w-full rounded-lg shadow-xl overflow-auto">
                    
                </div>
            </div>

        </div>
    );
}
