export interface FileItem {
  id: string;
  filename: string;
  filenameId: string;
  size: number;
  mimetype: string;
  uploadedAt: string;
  url: string;
}

export interface UploadResponse {
  id: string;
  filename: string;
  filenameId: string;
  size: number;
  mimetype: string;
  uploadedAt: string;
  url: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}