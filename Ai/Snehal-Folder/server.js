import {ChatGroq} from '@langchain/groq';
import dotenv from "dotenv";
import { stdin, stdout } from 'process';
dotenv.config();
import rl from 'readline/promises'

const readLine = rl.createInterface({
    input: stdin,
    output: stdout,
});

const llm = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY
});

// const aiMsg = await llm.invoke("What is the capital of India?");

// console.log(aiMsg.content);

while (true) {
    let userInput = await readLine.question("Enter your message:");
    const response = await llm.invoke(userInput);
    console.log(response.content)
}
