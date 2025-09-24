// src/App.js
import React, { useState } from 'react';
import axios from 'axios';
import './App.css'; // We'll add some styles

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setCaption(''); // Clear previous caption
    // Create a preview URL
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleGenerateCaption = async () => {
    if (!file) {
      alert('Please select an image first!');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setLoading(true);
    try {
      // Send the image to your Express backend
      const response = await axios.post('http://localhost:5001/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setCaption(response.data.caption);
    } catch (error) {
      console.error('Error uploading file:', error);
      setCaption('Error: Could not generate caption.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🖼️ AI Image Caption Generator ✍️</h1>
        <p>Upload an image and let the AI describe it for you.</p>
        <div className="uploader">
          <input type="file" accept="image/*" onChange={handleFileChange} />
          <button onClick={handleGenerateCaption} disabled={!file || loading}>
            {loading ? 'Generating...' : 'Generate Caption'}
          </button>
        </div>
        {preview && (
          <div className="result">
            <img src={preview} alt="Preview" className="preview-image" />
            {loading && <p className="loading-text">AI is thinking...</p>}
            {caption && <p className="caption"><strong>AI Caption:</strong> {caption}</p>}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;