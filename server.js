import express from "express";
import dotenv from "dotenv";
import { router } from "./routes/aiRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;


app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use('/', router);

app.listen(PORT, () => {
    console.log(`Server is running on : http://localhost:${PORT}`);
});