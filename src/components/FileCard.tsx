import React from 'react';
import { FileItem } from '../types';

interface FileCardProps {
  file: FileItem;
  onDelete: (filename: string) => void;
  onDownload: (filename: string) => void;
  formatDate: (date: string) => string;
  formatFileSize: (bytes: number) => string;
}

const FileCard: React.FC<FileCardProps> = ({
  file,
  onDelete,
  onDownload,
  formatDate,
  formatFileSize
}) => {
  const getFileIcon = (mimetype: string): string => {
    if (mimetype.startsWith('image/')) return '🖼️';
    if (mimetype.startsWith('video/')) return '🎥';
    if (mimetype.startsWith('audio/')) return '🎵';
    if (mimetype.includes('pdf')) return '📄';
    if (mimetype.includes('word') || mimetype.includes('document')) return '📝';
    if (mimetype.includes('excel') || mimetype.includes('spreadsheet')) return '📊';
    if (mimetype.includes('zip') || mimetype.includes('rar')) return '📦';
    return '📁';
  };

  const getFileExtension = (filename: string): string => {
    const parts = filename.split('.');
    return parts.length > 1 ? parts.pop()!.toUpperCase() : '';
  };

  return (
    <div className="file-card">
      <div className="file-icon">{getFileIcon(file.mimetype)}</div>
      <div className="file-info">
        <h3 className="file-name">{file.filename}</h3>
        <p className="file-extension">{getFileExtension(file.filename)}</p>
        <p className="file-size">{formatFileSize(file.size)}</p>
        <p className="file-date">{formatDate(file.uploadedAt)}</p>
      </div>
      <div className="file-actions">
        <button
          className="btn-download"
          onClick={() => onDownload(file.filenameId)}
          title="Download"
        >
          ⬇️
        </button>
        <button
          className="btn-delete"
          onClick={() => {
            if (window.confirm('Are you sure you want to delete this file?')) {
              onDelete(file.filenameId);
            }
          }}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default FileCard;