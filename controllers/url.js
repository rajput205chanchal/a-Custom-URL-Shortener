const { nanoid } = require("nanoid");
const URL = require("../models/url");
const { json } = require("express");
async function handleGenerateShortUrl(req, res) {
  try {
    const body = req.body;
    if (!body.url) return res.staus(400).json({ error: "url is required" });
    const shortId = nanoid(8);
    await URL.create({
      shortId: shortId,
      redirectURL: body.url,
      visitHistory: [],
    });
    return res.json({ id: shortId });
  } catch (error) {
    console
      .log(error)
      .res.json({ message: "kuch to galat hai!", error: error.message });
  }
}
module.exports = {
  handleGenerateShortUrl,
};
