

import express from "express";
import router from "./routes/index.js";
import cors from "cors";


const app = express();


// middleware
app.use(cors());
app.use(express.json());
// Parse URL-encoded bodies (e.g., HTML form submissions)
app.use(express.urlencoded({ extended: true }));



app.get('/', (req, res) => {
  res.send('Harvestly Backend is working!')
})

app.use("/api/v1", router);


export default app;
