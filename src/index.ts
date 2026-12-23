import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import cors from 'cors';

import routes from './routers/index';

const app = express();

app.use(morgan('dev'));
app.use(helmet());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false }));
app.use(
  compression({
    threshold: 1024,
  }),
);
app.use(cookieParser());

app.use('/api', routes);

export default app;
