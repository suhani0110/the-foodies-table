import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const { default: app } = await import("./app.js");

app.listen(process.env.PORT || 4000, () => {
  console.log(`🚀 Server started on port ${process.env.PORT}`);
});