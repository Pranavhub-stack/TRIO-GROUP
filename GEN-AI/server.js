import "dotenv/config";
import { ChatGroq } from "@langchain/groq";
import rl from "readline/promises";
import { stdin, stdout } from "process";

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
  // other params...
});

// const directAnswer = async()=>{
//   const aiMsg = await llm.invoke("descried about india in 100 words");

//   console.log("ai response:->",aiMsg.content);
// }

// directAnswer()



// const testAi = async () => {
//   const stream = await llm.stream("What would happen if every human on Earth could suddenly read each other's minds? Explain the consequences in an interesting way.");
//   for await (const chunk of stream) {
//     // console.log(chunk.text);
//     process.stdout.write(chunk.text)
//   }
// };

// testAi()

// console.log(aiMsg.content);

// const readLine = rl.createInterface({
//   input: stdin,
//   output: stdout,
// });

// console.log("Response :---->", response);

// readLine.close();

// while (true) {
//   const userInput = await readLine.question("Enter Your Question");
//   const aiMsg = await llm.invoke(userInput);

//     console.log(aiMsg.content);
    
// }
