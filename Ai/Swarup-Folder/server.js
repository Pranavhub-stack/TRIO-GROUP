import "dotenv/config";
import rl from "readline/promises";

import { ChatGroq } from "@langchain/groq";
import { stdin, stdout } from "process";

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
  // other params...
});

// const chatAI = async()=>{
// const response = await model.invoke("indian wether in 20 words")
// console.log(response.content);

// }
// chatAI()

const ReadLine = rl.createInterface({
  input: stdin,
  output: stdout,
});

const aiServiceFunction = async (userCHoice) => {
  while (true) {
    const userInput = await ReadLine.question(userCHoice);

    const response = await model.stream([
      {
        role: "user",
        content: userInput,
      },
    ]);

    for await (let chunks of response) {
      process.stdout.write(chunks.content);
    }
    process.stdout.write("\n");
  }
};

aiServiceFunction("How can i help You Today:---->");
