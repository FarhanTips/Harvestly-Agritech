import app from "./app.js";
import 'dotenv/config'
import { connectToMongoDB } from "./config/db.js";

const port = process.env.port || 5000;


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  connectToMongoDB();
})
