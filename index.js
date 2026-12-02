import CONFIG from './config.json' with { type: 'json' };
import express from 'express';
import { routes } from './routes.js';


const app = express();
const PORT = CONFIG.server.port;

app.use(express.json());
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`AI Summarizer listening on port ${PORT}`);
});
