import {ChatGroq} from '@langchain/groq';
import dotenv from "dotenv";
import { stdin, stdout } from 'process';
dotenv.config();
import rl from 'readline/promises'

const llm = new ChatGroq({
    model : "openai/gpt-oss-120b",
    apiKey : process.env.GROQ_API_KEY,
});

const readline = rl.createInterface ({
    input : stdin,
    output : stdout,
});

while (true) {
    const userInput = await readline.question("Enter:");
    const response = await llm.stream ([
        {
            role : "user",
            content : userInput
        }
    ]);

    for await (let chunks of response) {
        process.stdout.write(chunks.content);
        
    }

    process.stdout.write (" \n ")
}



// const readLine = rl.createInterface({
//     input : stdin,
//     output : stdout,
// });

// const llm = new ChatGroq({
//     model:"openai/gpt-oss-120b",
//     apiKey : process.env.GROQ_API_KEY,
// });

// while (true) {
//     const userInput = await readLine.question("Enter your message:");
//     const response = await llm.stream([
//         {
//             role:"user",
//             content:userInput,
//         },
//     ])
//     for await(let chunks of response) {
//        process.stdout.write(chunks.content)        
//     }
//     process.stdout.write("\n");
// }