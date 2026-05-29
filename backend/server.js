const connectDB = require("./src/config/db");
const app = require("./src/app");



connectDB().then(() => {
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}).catch((err) => {
  console.error(err);
  process.exit(1);
});

