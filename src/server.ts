import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
====================================
  Gym App Backend - DDD Architecture
====================================
  Server running on port ${PORT}
  Environment: ${process.env.NODE_ENV || 'development'}
  
  API Endpoints:
  - POST /api/auth/register
  - POST /api/auth/login
  - GET  /api/users/me
  - POST /api/workouts
  - GET  /api/workouts
  - PUT  /api/workouts/:id
  - DELETE /api/workouts/:id
  - POST /api/workouts/:id/clone
  - POST /api/workouts/:id/share
  - POST /api/exercises
  - GET  /api/exercises
  - POST /api/performance
  - GET  /api/performance/history
  
  Health check: GET /health
====================================
  `);
});
