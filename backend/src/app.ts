import express from 'express';
import cors from 'cors';

import authRouter from './routes/auth';
import usersRouter from './routes/users';
import playlistsRouter from './routes/playlists';
import autodumpRouter from './routes/autodump';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRouter);
app.use('/', usersRouter);
app.use('/', playlistsRouter);
app.use('/', autodumpRouter);

app.get('/', (_req, res) => res.json({ ok: true }));

export default app;
