import express from "express";
import 'dotenv/config';
const app = express();
const PORT= process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running At port ${PORT}`);
})



// server is created and running at port 3000