import express from 'express';
import bodyParser from 'body-parser';
import diskRoutes from './disk.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/disk', diskRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to the Disk Management API');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});