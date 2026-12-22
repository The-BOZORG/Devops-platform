import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import cors from 'cors';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  compression({
    threshold: 1024,
  }),
);
app.use(cookieParser());
app.use(morgan('combined'));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

export default app;
