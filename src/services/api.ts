import axios from 'axios';
import { FileItem, UploadResponse } from '../types';

const API_URL = 'http://localhost:5000/api/files';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fileService = {
  // Upload a file
  uploadFile: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post<UploadResponse>('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },

  // Get all files
  getFiles: async (): Promise<FileItem[]> => {
    const response = await api.get<FileItem[]>('/files');
    return response.data;
  },

  // Download a file
  downloadFile: async (filename: string): Promise<void> => {
    const response = await api.get(`/download/${filename}`, {
      responseType: 'blob',
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },

  // Delete a file
  deleteFile: async (filename: string): Promise<void> => {
    await api.delete(`/files/${filename}`);
  },
};

export default api;