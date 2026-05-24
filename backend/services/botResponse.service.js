export const getBotResponse = (message) => {
  const responses = {
    "hello": "Hi! How can I help you 😊",
    "how are you": "I'm just a bot, but I'm doing great!",
    "bye": "Goodbye! Have a great day 👋",
    "thank you": "You're welcome!",
    "what is python": "Python is a high-level programming language...",
    "hii": "Hello! How can I assist you today?",
    "help": "Sure! What do you need help with?",  
    "good morning": "Good morning! Hope you have a fantastic day ahead!",
    "good night": "Good night! Sleep well and sweet dreams!", 
    "tell me a joke": "Why did the scarecrow win an award? Because he was outstanding in his field! 😂",
    "what is javascript": "JavaScript is a versatile programming language primarily used for web development.",

  };

  return responses[message] || "Sorry, I don't understand that 😕";
};
