import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { EntitiesSchema } from "../../types/global"
import { OpenAI } from "openai";
import { zodResponseFormat } from "openai/helpers/zod";
import { loadEnv, defineConfig } from '@medusajs/framework/utils'
import { PROMPTS_MODULE } from "../../modules/prompts"
import PromptsModuleService from "../../modules/prompts/service"
import { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { DOCUMENTS_MODULE } from "../../modules/documents";
import DocumentsModuleService from "../../modules/documents/service"

loadEnv(process.env.cd || 'development', process.cwd())

type WorkflowInput = {
  prompt: string,
  document_id?: string
}

const generateAIInput = createStep(
  {
    name: "generate-ai-pdf",
    maxRetries: 20,
  },
  async (input: WorkflowInput, { container }) => {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // const promptsModuleService: PromptsModuleService = container.resolve(
    //   PROMPTS_MODULE
    // )

    // let messages: (
    //   OpenAI.Chat.Completions.ChatCompletionUserMessageParam |
    //   OpenAI.Chat.Completions.ChatCompletionAssistantMessageParam
    // )[];

    // if (input.orderitem_prompt_ID) {
    //   const chat_history = (await promptsModuleService.retrieveOrderitemPrompt(input.orderitem_prompt_ID)).chat_history.history as (
    //     OpenAI.Chat.Completions.ChatCompletionUserMessageParam |
    //     OpenAI.Chat.Completions.ChatCompletionAssistantMessageParam
    //   )[];
    //   messages = chat_history.map(msg => {
    //     if (typeof msg.content !== 'string') {
    //       return {
    //         ...msg,
    //         content: JSON.stringify(msg.content),
    //       };
    //     }
    //     return msg;
    //   });
    // } else {
    //   messages = [{
    //     role: "user",
    //     content: `${input.prompt}`,
    //   }]
    // }

    // console.log("Prompt used to generate: " + messages[0].content)

    const documentsModuleService: DocumentsModuleService = container.resolve(
      DOCUMENTS_MODULE
    )

    let messages: (
      OpenAI.Chat.Completions.ChatCompletionUserMessageParam |
      OpenAI.Chat.Completions.ChatCompletionAssistantMessageParam
    )[];

    if (input.document_id) {
      const chat_history = (await documentsModuleService.retrieveDocument(input.document_id)).chat_history.history as (
        OpenAI.Chat.Completions.ChatCompletionUserMessageParam |
        OpenAI.Chat.Completions.ChatCompletionAssistantMessageParam
      )[];
      chat_history.push({
        role: "user",
        content: `${input.prompt}`,
      })
      const updatedDoc = await documentsModuleService.updateDocuments({
        id: input.document_id, chat_history: {history: chat_history}
      })

      messages = chat_history.map(msg => {
        if (typeof msg.content !== 'string') {
          return {
            ...msg,
            content: JSON.stringify(msg.content),
          };
        }
        return msg;
      });
    } else {
      messages = [{
        role: "user",
        content: `${input.prompt}`,
      }]
    }

    console.log("Prompt used to generate: " + messages[0].content)


    const completion = await client.chat.completions.create({
      model: "gpt-4o",
      messages: messages,
      response_format: zodResponseFormat(EntitiesSchema, "entities"),
    });
    const responseData = completion.choices[0].message.content;

    if (responseData !== null) {
      const parsedData = EntitiesSchema.parse(JSON.parse(responseData));
      return new StepResponse(parsedData)
    }
  }

)

export default generateAIInput