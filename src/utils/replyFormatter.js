export const cleanReply = (text) => {
  return text.replace(/\n{3,}/g, "\n\n").trim();
};