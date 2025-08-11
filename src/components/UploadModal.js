import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useToast } from '../context/ToastContext';
import * as api from '../api';

function UploadModal({ onUpload, onClose }) {
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [docType, setDocType] = useState('pitchDeck');
  const { showToast } = useToast();

  const onDrop = useCallback(acceptedFiles => {
    setFiles(
      acceptedFiles.map(file =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
        })
      )
    );
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
        '.xlsx',
      ],
    },
    maxFiles: 1,
  });

  const handleUpload = async () => {
    if (files.length === 0) return;
    setIsUploading(true);

    try {
      await api.uploadDocument(files[0], docType);
      showToast('Document uploaded successfully!', 'success');
      onUpload(); // This tells the dashboard to refresh its data
    } catch (err) {
      console.error('Failed to upload document', err);
      showToast(err.message || 'File upload failed.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2 className="login-title">Upload Document</h2>
        <div className="form-group">
          <label htmlFor="docType">Document Type</label>
          <select
            id="docType"
            className="form-input"
            value={docType}
            onChange={e => setDocType(e.target.value)}
          >
            <option value="pitchDeck">Pitch Deck (PDF)</option>
            <option value="financials">Financials (XLS/XLSX)</option>
          </select>
        </div>
        <div
          {...getRootProps()}
          className={`dropzone ${isDragActive ? 'active' : ''}`}
        >
          <input {...getInputProps()} />
          {files.length > 0 ? (
            <p>{files[0].name}</p>
          ) : (
            <p>Drag 'n' drop a file here, or click to select a file</p>
          )}
        </div>
        {isUploading && (
          <div className="loader-container">
            <div className="spinner"></div>
            <p className="loader-text">Uploading...</p>
          </div>
        )}
        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={isUploading}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleUpload}
            disabled={files.length === 0 || isUploading}
          >
            {isUploading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default UploadModal;
