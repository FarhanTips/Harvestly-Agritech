import app from "./app.js";
import 'dotenv/config'
import { connectToMongoDB } from "./config/db.js";

const port = process.env.port || 5000;

await connectToMongoDB();

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})



// Question: db.js kokhon execute hoy?
// server.js entry point হলেও, সেটি যখন db.js import করে, তখন server.js-এর মূল code execute হওয়ার আগেই db.js execute হয়।

// অর্থাৎ db.js-এর db reference তৈরি হয় connectToMongoDB() call হওয়ারও আগে।

// এটাই ES Module-এর dependency evaluation-এর নিয়ম।

// একটা গুরুত্বপূর্ণ বিষয়: JavaScript ES Module-এ কোনো module import করলে, importing module-এর body execute হওয়ার আগেই imported module execute হয় (dependency evaluation অনুযায়ী)।

