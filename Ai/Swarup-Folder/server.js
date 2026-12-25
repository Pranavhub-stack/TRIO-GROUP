import "dotenv/config"
import r from 'readline/promises'
import {ChatGroq} from '@langchain/groq'

const model = new ChatGroq({
  model:"openai/gpt-oss-120b",
  apiKey:process.env.GROQ_API_KEY,
})

const readline = r.createInterface({
  input:process.stdin,
  output:process.stdout
})

while (true) {
  const userInput = await readline.question("What you Want to Know")

  const response = await model.stream([
    {
      role:"human",
      content:userInput
    }
  ])

  for await (let chunk of response) {
      process.stdout.write(chunk.content)
  }

  process.stdout.write("\n")
}

