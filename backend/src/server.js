import express from 'express';
import path from 'path';
import cors from 'cors';
import { ENV } from './config/env.js';


const __dirname = path.resolve();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());





app.get("/api/health", (req, res) => {
    res.json({ status: "OK", timestamp: new Date() });
});



if(ENV.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../admin/dist'))); 
    app.get('/{*any}', (req, res) => {
        res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"));
    });   
}
app.listen(PORT, () => {
    console.log(`Server is 😊😊 running on http://localhost:${PORT}`);
});