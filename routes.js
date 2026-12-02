import { Router } from 'express';


export const routes = Router();

routes.post('/summarize', (req, res) => {
    res.send('Hello World!');
});
