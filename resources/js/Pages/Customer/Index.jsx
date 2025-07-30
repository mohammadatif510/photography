import React from 'react';
import '../../../css/customer.css';
import Navbar from "../Components/Navbar";
import { Link, router, usePage } from '@inertiajs/react';
import { Button } from 'react-bootstrap';
import ConfirmDeleteModal from './ConfirmDeleteModal';
import CreateEditModal from './CreateEditModal';

export default function CustomerIndex({ customers }) {
    const [showCreateEditModal, setShowCreateEditModal] = React.useState(false);
    const [selectedCustomer, setSelectedCustomer] = React.useState(null);

    const [showConfirmDeleteModal, setShowConfirmDeleteModal] = React.useState(false);
    const [customerToDeleteId, setCustomerToDeleteId] = React.useState(null);
    const [customerToDeleteName, setCustomerToDeleteName] = React.useState('');

    const handleAddClick = () => {
        setSelectedCustomer(null); 
        setShowCreateEditModal(true);
    };

    const handleEditClick = (customer) => {
        setSelectedCustomer(customer);
        setShowCreateEditModal(true);
    };

    const handleCloseCreateEditModal = () => {
        setShowCreateEditModal(false);
        setSelectedCustomer(null); 
    };

    const handleDeleteClick = (customer) => {
        setCustomerToDeleteId(customer.id);
        setCustomerToDeleteName(customer.name);
        setShowConfirmDeleteModal(true);
    };

    const handleConfirmDelete = () => {
        if (customerToDeleteId) {
            router.delete(`/customer/${customerToDeleteId}`, {
                onSuccess: () => {
                    setShowConfirmDeleteModal(false);
                    setCustomerToDeleteId(null);
                    setCustomerToDeleteName('');
                },
                onError: (errors) => {
                    setShowConfirmDeleteModal(false);
                    setCustomerToDeleteId(null);
                    setCustomerToDeleteName('');
                },
            });
        }
    };

    const handleCancelDelete = () => {
        setShowConfirmDeleteModal(false);
        setCustomerToDeleteId(null);
        setCustomerToDeleteName('');
    };

    const customerList = Array.isArray(customers) ? customers : [];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white px-4 py-8">
            <Navbar />

            <div className="mt-8">
                <div className="d-flex justify-content-center items-center mb-6">
                    <h1 className="text-4xl font-bold text-white glow-text" style={{ position: 'absolute' }}>
                        Customer List
                    </h1>
                    <Button onClick={handleAddClick} className="ml-4 add-customer-button">
                        Add Customer
                    </Button>
                </div>

                <div className="mt-5 customer-table-wrapper w-full rounded-lg shadow-xl overflow-auto">
                    <table className="customer-table w-full text-sm">
                        <thead className="customer-table-head">
                            <tr>
                                <th className="px-6 py-3 text-left font-semibold">#</th>
                                <th className="px-6 py-3 text-left font-semibold">Name</th>
                                <th className="px-6 py-3 text-left font-semibold">Email</th>
                                <th className="px-6 py-3 text-left font-semibold">Phone</th>
                                <th className="px-6 py-3 text-right font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300">
                            {customerList.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center px-6 py-6 no-customers-message">
                                        No customers found.
                                    </td>
                                </tr>
                            ) : (
                                customerList.map((customer, index) => (
                                    <tr key={customer.id} className="customer-table-row">
                                        <td className="px-6 py-4">{index + 1}</td>
                                        <td className="px-6 py-4">{customer.name}</td>
                                        <td className="px-6 py-4">{customer.email}</td>
                                        <td className="px-6 py-4">{customer.phone}</td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <button
                                                onClick={() => handleEditClick(customer)}
                                                className="customer-action-button edit"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(customer)}
                                                className="customer-action-button delete"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <CreateEditModal
                show={showCreateEditModal}
                hide={handleCloseCreateEditModal}
                customerData={selectedCustomer}
            />

            <ConfirmDeleteModal
                show={showConfirmDeleteModal}
                hide={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                customerName={customerToDeleteName}
            />
        </div>
    );
}
