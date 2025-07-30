import React from 'react';
import { Modal } from 'react-bootstrap';
import '../../../css/createEditModal.css';


export default function ConfirmDeleteModal({ show, hide, onConfirm, customerName }) {
    return (
        <Modal show={show} onHide={hide} centered dialogClassName="modal-dialog-glow">
            <div className="modal-content-glow">
                <Modal.Header className="modal-header-glow">
                    <h5 className="modal-title-glow">
                        Confirm Deletion
                    </h5>
                    <button type="button" className="modal-close-button" onClick={hide}>
                        &times;
                    </button>
                </Modal.Header>

                <Modal.Body className="modal-body-glow">
                    <p className="text-center text-lg">
                        Are you sure you want to delete <span className="font-bold text-pink-400">{customerName}</span>?
                        This action cannot be undone.
                    </p>
                </Modal.Body>

                <div className="modal-footer-glow">
                    <div className="hstack gap-2 justify-content-end">
                        <button
                            type="button"
                            className="btn-modal-close"
                            onClick={hide}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="btn-modal-submit btn-delete-confirm"
                            onClick={onConfirm}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </Modal>
    );
}
