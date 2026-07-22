const replies = [
  "That's interesting.",
  "Tell me more.",
  "😊",
  "Really?",
  "Sounds good!",
  "I agree.",
  "Haha 😂",
];

export function getMockReply() {
  return replies[Math.floor(Math.random() * replies.length)];
}