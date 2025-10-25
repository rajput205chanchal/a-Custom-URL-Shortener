const express = require("express");
const app = express();
const { connectToMongoDB } = require("./connect");
const URL = require("./models/url");
const urlRoute = require("./routes/url");
const port = 8001;

connectToMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("mongodb connected")
);

app.use(express.json());
app.use("/url", urlRoute);
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
   const entry=await URL.findOneAndUpdate({
    shortId
  },
  {
    $push:{
    visitHistory:{
     timestamp:Date.now(),
    },
  },
});
res.redirect(entry.redirectURL);
});
app.listen(port, () => console.log(`server started at port :${port}`));
