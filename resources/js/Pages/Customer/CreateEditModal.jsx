import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { Form, FormGroup, Modal, Spinner } from "react-bootstrap";
import '../../../css/createEditModal.css';

export default function CreateEditModal({ show, hide, customerData = null }) {
    
    const isEdit = !!customerData;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: customerData ? customerData.name : '',
        email: customerData ? customerData.email : '',
        phone: customerData ? customerData.phone : '',
    });

    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            
            put(`/customer/${customerData.id}`, {
                onSuccess: () => {
                    hide(); 
                    reset();
                },
                onError: () => {
                   
                },
            });
        } else {
            post('/customer', {
                onSuccess: () => {
                    hide(); 
                    reset();
                },
                onError: () => {
                  
                },
            });
        }
    };

    React.useEffect(() => {
        if (!show) {
            reset(); 
        } else {
          
            if (customerData) {
                setData({
                    name: customerData.name,
                    email: customerData.email,
                    phone: customerData.phone,
                });
            } else {
                reset(); 
            }
        }
    }, [show, customerData]); 

    return (
        <Modal show={show} onHide={hide} centered dialogClassName="modal-dialog-glow">
            <div className="modal-content-glow">
                <Modal.Header className="modal-header-glow">
                    <h5 className="modal-title-glow">
                        {isEdit ? 'Edit Customer' : 'Add New Customer'}
                    </h5>
                    <button type="button" className="modal-close-button" onClick={hide}>
                        &times; 
                    </button>
                </Modal.Header>

                <Form onSubmit={handleSubmit} className="modal-form">
                    <Modal.Body className="modal-body-glow">
                        <FormGroup className="mb-3">
                            <Form.Label className="form-label-glow" htmlFor="name">Name</Form.Label>
                            <Form.Control
                                type="text"
                                id="name"
                                name="name"
                                className={`form-control-glow ${errors.name ? 'is-invalid' : ''}`}
                                value={data.name}
                                onChange={handleChange}
                                
                            />
                            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <Form.Label className="form-label-glow" htmlFor="email">Email</Form.Label>
                            <Form.Control
                                type="email"
                                id="email"
                                name="email"
                                className={`form-control-glow ${errors.email ? 'is-invalid' : ''}`}
                                value={data.email}
                                onChange={handleChange}
                                
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <Form.Label className="form-label-glow" htmlFor="phone">Phone</Form.Label>
                            <Form.Control
                                type="text"
                                id="phone"
                                name="phone"
                                className={`form-control-glow ${errors.phone ? 'is-invalid' : ''}`}
                                value={data.phone}
                                onChange={handleChange}
                            />
                            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                        </FormGroup>

                    </Modal.Body>
                    <div className="modal-footer-glow">
                        <div className="hstack gap-2 justify-content-end">
                            <button
                                type="button"
                                className="btn-modal-close"
                                onClick={hide}
                                disabled={processing}
                            >
                                Close
                            </button>

                            <button
                                type="submit"
                                className="btn-modal-submit"
                                disabled={processing}
                            >
                                {processing ? (
                                    <Spinner
                                        as="span"
                                        animation="border"
                                        size="sm"
                                        role="status"
                                        aria-hidden="true"
                                        className="spinner-glow"
                                    />
                                ) : (
                                    <span>{isEdit ? 'Update' : 'Create'}</span>
                                )}
                            </button>
                        </div>
                    </div>
                </Form>
            </div>
        </Modal>
    );
}
