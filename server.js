// import path from "path";

require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")


connectToDB()

// const _dirname = path.resolve();

// app.use(express.static(path.join(_dirname,"/Frontend/dist")));
// app.get('*', (_,res) => {
//     res.sendFile(path.resolve(_dirname, "Frontend", "dist", "index.html"));
// })



module.exports = app;
// app.listen(3000, () => {
//     console.log("Server is running on port 3000")
// })
