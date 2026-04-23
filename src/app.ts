import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import routes from './presentation/routes/index.js';
import { errorMiddleware } from './presentation/middlewares/errorMiddleware.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rota de health check
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Rotas da API
app.use('/api', routes);

// Middleware de erro (deve ser o último)
app.use(errorMiddleware);

export default app;
