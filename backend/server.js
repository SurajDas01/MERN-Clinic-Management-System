import app from "./util/app.js"; 
import { config } from "dotenv";

config({ path: "./config.env" });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
