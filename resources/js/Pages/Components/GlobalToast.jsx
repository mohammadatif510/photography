
import '../../../css/toast.css'; 

import React, { useState, useEffect } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { usePage } from '@inertiajs/react'; 

export default function GlobalToast() {
     const { flash } = usePage().props || { flash: {} };
    
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState('success');

    useEffect(() => {
        if (flash && flash.success) {
            console.log('GlobalToast: Showing success toast:', flash.success);
            setToastMessage(flash.success);
            setToastType('success');
            setShowToast(true);
        } else if (flash && flash.error) { 
            console.log('GlobalToast: Showing error toast:', flash.error); 
            setToastMessage(flash.error);
            setToastType('error');
            setShowToast(true);
        } else {
            console.log('GlobalToast: No flash message detected.'); 
        }
    }, [flash]);
    const headerText = toastType === 'success' ? 'Success!' : 'Error!';
    const headerClass = toastType === 'success' ? 'toast-header-glow-success' : 'toast-header-glow-error';

    return (
        <ToastContainer position="top-end" className="p-3">
            <Toast
                onClose={() => setShowToast(false)}
                show={showToast}
                delay={3000} 
                autohide
                className="toast-glow"
            >
                <Toast.Header className={headerClass}>
                    <strong className="me-auto">{headerText}</strong>
                </Toast.Header>
                <Toast.Body className="toast-body-glow">{toastMessage}</Toast.Body>
            </Toast>
        </ToastContainer>
    );
}
