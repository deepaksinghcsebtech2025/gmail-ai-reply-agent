import { google } from "googleapis";

export const getUnreadEmails = async (auth) => {
  const gmail = google.gmail({ version: "v1", auth });

  const res = await gmail.users.messages.list({
    userId: "me",
    q: "is:unread"
  });

  return res.data.messages || [];
};

export const getEmailContent = async (auth, messageId) => {
  const gmail = google.gmail({ version: "v1", auth });

  const res = await gmail.users.messages.get({
    userId: "me",
    id: messageId
  });

  const parts = res.data.payload.parts || [];
  const body = parts.find(p => p.mimeType === "text/plain");

  if (!body) return "";

  return Buffer.from(body.body.data, "base64").toString("utf-8");
};

export const sendReply = async (auth, to, subject, message) => {
  const gmail = google.gmail({ version: "v1", auth });

  const rawMessage = Buffer.from(
    `To: ${to}\r\nSubject: Re: ${subject}\r\n\r\n${message}`
  ).toString("base64");

  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: rawMessage
    }
  });
};