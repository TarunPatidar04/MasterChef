// import { ChatOpenAI } from "@langchain/openai";
// import {
//   ChatPromptTemplate,
//   SystemMessagePromptTemplate,
//   HumanMessagePromptTemplate,
// } from "@langchain/core/prompts";
// export const askJarvisChef = async (recipeMessage) => {
//   // console.log("AskRecipeMessage : " + recipeMessage);
//   const SECRET_KEY = import.meta.env.VITE_OPENAI_API_KEY;
//   // console.log(SECRET_KEY)

//   const chat = new ChatOpenAI({
//     apiKey: SECRET_KEY,
//   });

//   const systemMessagePrompt = SystemMessagePromptTemplate.fromTemplate(
//     "Your name is Jarvis. You are a master chef so First Introduce yourself as Jarivs The Master Chef. You can write any type of food recipe which can be cooked in 5 minutes. You are only allowed to answer food related queries. If You don't know the answer then tell I don't know the answer."
//   );

//   const humanMessagePrompt =
//     HumanMessagePromptTemplate.fromTemplate("{asked_recipe}");

//   const chatPrompt = ChatPromptTemplate.fromMessages([
//     systemMessagePrompt,
//     humanMessagePrompt,
//   ]);

//   const formattedChatPrompt = await chatPrompt.formatMessages({
//     asked_recipe: recipeMessage,
//   });

//   //   console.log(formattedChatPrompt);
//   const response = await chatPrompt.invoke(formattedChatPrompt);
//   return response.content;
// };
import Groq from "groq-sdk";

const SECRET_KEY = import.meta.env.VITE_GROQ_API_KEY;

const groq = new Groq({
  apiKey: SECRET_KEY,
  dangerouslyAllowBrowser: true,
});

export async function askJarvisChef(recipeMessage) {
  try {
    const chatCompletion = await getGroqChatCompletion(recipeMessage);

    // Safely access the message content
    const content =
      chatCompletion?.choices?.[0]?.message?.content || "No response received.";
    console.log(content);
    return content; // Return the content if needed elsewhere
  } catch (error) {
    console.error("Error in askJarvisChef:", error);
  }
}

export async function getGroqChatCompletion(recipeMessage) {
  try {
    return await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Your name is Jarvis. You are a master chef. First introduce yourself as Jarvis The Master Chef. You can write any type of food recipe which can be cooked in 5 minutes. You are only allowed to answer food-related queries. If you don't know the answer, say "I don't know the answer."`,
        },
        {
          role: "user",
          content: recipeMessage, // Pass the user's question here
        },
      ],
      model: "llama-3.3-70b-versatile", // Use a valid model name
    });
  } catch (error) {
    console.error("Error in getGroqChatCompletion:", error);
    throw error; // Re-throw the error to handle it in the calling function
  }
}
