import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import FileList from './components/FileList';
import './App.css';

const App: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📂 Share Files</h1>
        <p>Upload, share, and manage your files</p>
      </header>

      <main className="app-main">
        <section className="upload-section">
          <FileUpload onUploadSuccess={handleUploadSuccess} />
        </section>

        <section className="files-section">
          <FileList key={refreshKey} />
        </section>
      </main>

      <footer className="app-footer">
        <p>Share Files App - Built with React & Express</p>
      </footer>
    </div>
  );
};

export default App;