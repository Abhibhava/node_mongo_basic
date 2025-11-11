import express from 'express';
import { PORT, mongo_url } from './config.js';
const app = express();

console.log(mongo_url)
app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/user', (req, res) => {
    res.send('Hello from Users URL');
});

app.listen(PORT, () => {
    console.log('Example app listening on port 3000!');
}); 