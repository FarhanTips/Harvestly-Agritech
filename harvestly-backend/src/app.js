

import express from "express";
import router from "./routes/index.js";

const app = express();


// middleware
// app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.send('Harvestly Backend is working!')
})

app.use("/api/v1", router);


export default app;
