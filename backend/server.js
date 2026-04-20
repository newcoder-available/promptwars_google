const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// OpenAPI Spec definition
const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "ResQNet REST API",
    version: "1.0.0",
    description: "API for AI-powered Disaster Response Coordination Platform"
  },
  paths: {
    "/ping": {
      get: {
        summary: "Health Check",
        responses: { "200": { description: "Successful response" } }
      }
    },
    "/api/incidents": {
      get: {
        summary: "Get incidents",
        responses: { "200": { description: "Successful response" } }
      },
      post: {
        summary: "Create incident",
        responses: { "201": { description: "Incident generated" } }
      }
    }
  }
};

// Endpoints
app.get('/ping', (req, res) => {
  res.status(200).json({ status: 'ok', server: 'ResQNet Backend Phase 1' });
});

app.get('/api/docs', (req, res) => {
  res.json(swaggerDocument);
});

// Mock incident routes
app.get('/api/incidents', (req, res) => {
  res.status(200).json({
    data: [
      { id: 'INC-001', severity: 5, status: 'Active', zone: 'Sector A' }
    ]
  });
});

app.post('/api/incidents', (req, res) => {
  const payload = req.body;
  console.log("Received new incident payload:", payload);
  // Input sanitation simulate
  if (!payload.description) {
    return res.status(400).json({ error: 'Description required' });
  }
  res.status(201).json({ 
    message: 'Incident reported successfully', 
    id: 'INC-' + Math.floor(Math.random() * 1000) 
  });
});

app.listen(PORT, () => {
  console.log(`ResQNet API Server Phase 1 running on port ${PORT}`);
});
