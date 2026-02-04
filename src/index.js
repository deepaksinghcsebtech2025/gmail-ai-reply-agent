import express from "express";
import { oAuth2Client, SCOPES } from "./config/googleAuth.js";
import { getUnreadEmails, getEmailContent, sendReply } from "./services/gmailService.js";
import { generateReply } from "./services/aiService.js";
import { cleanReply } from "./utils/replyFormatter.js";

const app = express();

app.get("/", (req, res) => {
  const url = oAuth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES
  });

  res.send(`<a href="${url}">Authorize Gmail</a>`);
});

app.get("/oauth2callback", async (req, res) => {
  const { code } = req.query;

  const { tokens } = await oAuth2Client.getToken(code);
  oAuth2Client.setCredentials(tokens);

  const emails = await getUnreadEmails(oAuth2Client);

  for (const email of emails) {
    const body = await getEmailContent(oAuth2Client, email.id);
    if (!body) continue;

    const aiReply = await generateReply(body);
    const finalReply = cleanReply(aiReply);

    console.log("Generated Reply:\n", finalReply);
  }

  res.send("AI replies generated. Check console.");
});

app.listen(3000, () => {
  console.log("🚀 Gmail AI Reply Agent running on port 3000");
});