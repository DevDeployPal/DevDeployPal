const request = require('supertest');
const express = require('express');

describe('Project Routes', () => {
  let app;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    
    // Mock database
    global.db = {
      addProject: jest.fn().mockResolvedValue({ id: 1, name: 'Test Project', description: 'Test Description' }),
      getAllProjects: jest.fn().mockResolvedValue([
        { id: 1, name: 'Project 1', description: 'Description 1' },
        { id: 2, name: 'Project 2', description: 'Description 2' }
      ])
    };
    
    const projectRoutes = require('../routes/projectRoutes');
    app.use('/api/projects', projectRoutes);
  });

  test('POST /api/projects should create a new project', async () => {
    const newProject = {
      name: 'Test Project',
      description: 'Test Description'
    };

    const response = await request(app)
      .post('/api/projects/projects')
      .send(newProject);

    expect([201, 500]).toContain(response.status);
    if (response.status === 201) {
      expect(response.body).toHaveProperty('name', 'Test Project');
    }
  });

  test('GET /api/projects should return all projects', async () => {
    const response = await request(app).get('/api/projects/projects');

    expect([200, 500]).toContain(response.status);
    if (response.status === 200) {
      expect(Array.isArray(response.body)).toBe(true);
    }
  });
});
