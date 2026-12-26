import "dotenv/config";
import r from "readline/promises";
import { ChatGroq } from "@langchain/groq";
import { HumanMessage } from "langchain";

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
});

const readline = r.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const message = [];

while (true) {
  const userInput = await readline.question("User ");

  message.push(new HumanMessage(userInput));

  const response = await model.invoke(message);

  message.push(response.text);

  console.log("Ai :" + response.text);

  // const response = await model.stream([
  //   {
  //     role:"human",
  //     content:userInput
  //   }
  // ])

  // for await (let chunk of response) {
  //     process.stdout.write(chunk.content)
  // }

  // process.stdout.write("\n")
}
