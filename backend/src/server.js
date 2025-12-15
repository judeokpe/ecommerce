import express from 'express';

import cors from 'cors';


const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());



app.get('/', (req, res) => {
    res.send('Hello, World!');
}   );

app.get("/api/health", (req, res) => {
    res.json({ status: "OK", timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log(`Server is 😊😊 running on http://localhost:${PORT}`);
});