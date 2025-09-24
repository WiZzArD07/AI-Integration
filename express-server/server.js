// server.js
const express = require('express');
const multer = require('multer');
const axios = require('axios');
const cors = require('cors');
const FormData = require('form-data');

const app = express();
const port = 5001; 

// MIDDLEWARE 
app.use(cors()); 
const upload = multer({ storage: multer.memoryStorage() }); 

//ROUTES
app.post('/api/upload', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  console.log('Image received by Express server.');

 
  const AI_SERVICE_URL = 'http://localhost:8000/generate-caption';

  
  const form = new FormData();
  form.append('image_file', req.file.buffer, {
    filename: req.file.originalname,
    contentType: req.file.mimetype,
  });

  try {
   
    const response = await axios.post(AI_SERVICE_URL, form, {
      headers: {
        ...form.getHeaders(),
      },
    });

    console.log('Caption received from AI service:', response.data);

    
    res.json(response.data);
  } catch (error) {
    console.error('Error forwarding image to AI service:', error.message);
    res.status(500).send('Error processing image.');
  }
});

app.listen(port, () => {
  console.log(`🚀 Express server listening at http://localhost:${port}`);
});