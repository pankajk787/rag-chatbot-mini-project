import readline from "readline/promises";
import Groq from "groq-sdk";
import { vectorStore } from "./prepare.js";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function chat () {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    while(true) {
        const question = await rl.question("You: ");

        if(question.toLowerCase() === "bye" || question.toLowerCase() === "quit" || question.toLowerCase() === "exit") {
            break;
        }

        // Retrieve relevant info from vector store
        const relevantChunks = await vectorStore.similaritySearch(question, 3);
        const context = relevantChunks.map(chunk => chunk.pageContent).join("\n\n");

        const systemPrompt = `You are an assisstant for answering user input questions. 
        Use the following relevant pieces of retrieved context to answer the question. If you don't know the answer - say I don't know.`

        const userQuery = `Question: ${question}
        Relevant context: ${context}`
        const completions = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: 'user',
                    content: userQuery
                }
            ],
            model: 'llama-3.3-70b-versatile'
        });
        console.log(`Assisstant: ${completions.choices[0].message.content}`)
    }

    rl.close();
}
chat();