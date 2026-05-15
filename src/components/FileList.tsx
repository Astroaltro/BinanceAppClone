import React, { useState, useEffect } from 'react';
import { FileItem } from '../types';
import { fileService } from '../services/api';
import FileCard from './FileCard';

const FileList: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const fileList = await fileService.getFiles();
      setFiles(fileList);
    } catch (error) {
      console.error('Error loading files:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (filename: string) => {
    try {
      await fileService.deleteFile(filename);
      setFiles(files.filter(f => f.filenameId !== filename));
    } catch (error) {
      console.error('Error deleting file:', error);
    }
  };

  const handleDownload = async (filename: string) => {
    try {
      await fileService.downloadFile(filename);
    } catch (error) {
      console.error('Error downloading file:', error);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  if (isLoading) {
    return <div className="loading">Loading files...</div>;
  }

  if (files.length === 0) {
    return <div className="no-files">No files uploaded yet</div>;
  }

  return (
    <div className="file-list">
      <h2>Uploaded Files ({files.length})</h2>
      <div className="file-grid">
        {files.map((file) => (
          <FileCard
            key={file.filenameId}
            file={file}
            onDelete={handleDelete}
            onDownload={handleDownload}
            formatDate={formatDate}
            formatFileSize={formatFileSize}
          />
        ))}
      </div>
    </div>
  );
};

export default FileList;