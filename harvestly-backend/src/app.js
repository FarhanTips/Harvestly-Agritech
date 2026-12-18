

import express from "express";

const app = express();


// middleware
// app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.send('Harvestly Backend is working!')
})



export default app;
