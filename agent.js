import { createAgent, tool, humanInTheLoopMiddleware } from "langchain";
import * as z from "zod";
import { ChatGroq } from "@langchain/groq";
import { MemorySaver } from "@langchain/langgraph";
import readLIne from "node:readline/promises";
import { Command } from "@langchain/langgraph";


// Installing the OpenAI integration
// npm install @langchain/openai
const gmailEmails = {
  messages: [
    {
      id: "18c3f2a1b5d6e789",
      threadId: "18c3f2a1b5d6e789",
      labelIds: ["INBOX", "UNREAD"],
      snippet:
        "Hi, I purchased your React course but I am not satisfied and would like a refund...",
      payload: {
        headers: [
          { name: "From", value: "rahul.sharma@gmail.com" },
          { name: "To", value: "support@codersgyan.com" },
          { name: "Subject", value: "Refund Request - React Course" },
          { name: "Date", value: "Mon, 4 Nov 2024 10:30:00 +0000" },
        ],
        body: {
          data: "SGksIEkgcHVyY2hhc2VkIHlvdXIgUmVhY3QgY291cnNlIGJ1dCBJIGFtIG5vdCBzYXRpc2ZpZWQgYW5kIHdvdWxkIGxpa2UgYSByZWZ1bmQu",
        },
      },
      internalDate: "1730716200000",
    },

    {
      id: "28d4a2c1e7b9f123",
      threadId: "28d4a2c1e7b9f123",
      labelIds: ["INBOX"],
      snippet:
        "Hello, I was charged twice for the Node.js course. Please refund one payment...",
      payload: {
        headers: [
          { name: "From", value: "anita.verma@gmail.com" },
          { name: "To", value: "billing@codersgyan.com" },
          { name: "Subject", value: "Double Charge Refund" },
          { name: "Date", value: "Tue, 5 Nov 2024 12:15:00 +0000" },
        ],
        body: {
          data: "SGVsbG8sIEkgd2FzIGNoYXJnZWQgdHdpY2UgZm9yIHRoZSBOb2RlLmpzIGNvdXJzZS4gUGxlYXNlIHJlZnVuZCBvbmUgcGF5bWVudC4=",
        },
      },
      internalDate: "1730801700000",
    },

    {
      id: "39e5b3d2a8c7f456",
      threadId: "39e5b3d2a8c7f456",
      labelIds: ["INBOX"],
      snippet:
        "Hey, I really loved your JavaScript course. It helped me a lot in my job...",
      payload: {
        headers: [
          { name: "From", value: "imran.khan@gmail.com" },
          { name: "To", value: "support@codersgyan.com" },
          { name: "Subject", value: "Great Course!" },
          { name: "Date", value: "Wed, 6 Nov 2024 09:00:00 +0000" },
        ],
        body: {
          data: "SGV5LCBJIHJlYWxseSBsb3ZlZCB5b3VyIEphdmFTY3JpcHQgY291cnNlLiBJdCBoZWxwZWQgbWUgaW4gbXkgam9iLg==",
        },
      },
      internalDate: "1730883600000",
    },

    {
      id: "47f6c4e3b9d8g789",
      threadId: "47f6c4e3b9d8g789",
      labelIds: ["INBOX", "UNREAD"],
      snippet:
        "I accidentally purchased the Python course. Kindly process a refund...",
      payload: {
        headers: [
          { name: "From", value: "priya.singh@gmail.com" },
          { name: "To", value: "support@codersgyan.com" },
          { name: "Subject", value: "Accidental Purchase - Refund Needed" },
          { name: "Date", value: "Thu, 7 Nov 2024 14:20:00 +0000" },
        ],
        body: {
          data: "SSBhY2NpZGVudGFsbHkgcHVyY2hhc2VkIHRoZSBQeXRob24gY291cnNlLiBQbGVhc2UgcHJvY2VzcyBhIHJlZnVuZC4=",
        },
      },
      internalDate: "1730970000000",
    },

    {
      id: "58g7d5f4c1e9h012",
      threadId: "58g7d5f4c1e9h012",
      labelIds: ["INBOX"],
      snippet:
        "Can you provide more details about the advanced MongoDB course?",
      payload: {
        headers: [
          { name: "From", value: "vikas.patel@gmail.com" },
          { name: "To", value: "info@codersgyan.com" },
          { name: "Subject", value: "Course Inquiry - MongoDB" },
          { name: "Date", value: "Fri, 8 Nov 2024 11:45:00 +0000" },
        ],
        body: {
          data: "Q2FuIHlvdSBwcm92aWRlIG1vcmUgZGV0YWlscyBhYm91dCB0aGUgYWR2YW5jZWQgTW9uZ29EQiBjb3Vyc2U/",
        },
      },
      internalDate: "1731056700000",
    },
  ],
  resultSizeEstimate: 5,
};

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
  // other params...
});

const getEmails = tool(
  async () => {
    //todo:Gmail api calll
    return JSON.stringify(gmailEmails);
  },
  {
    name: "get_emails",
    description: "Get the email from inbox",
  },
);

const refund = tool(
  async ({ emails }) => {
    //todo:access backend api call
    // console.log("Refunding these emails:", emails);
    return "✅ All refund process are successfully";
  },
  {
    name: "refund",
    description: "Process the refund for given emails",
    schema: z.object({
      emails: z
        .array(z.string())
        .describe("The list of the email which need to be refunded"),
    }),
  },
);

const agent = createAgent({
  model: llm,
  tools: [getEmails, refund],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        refund: true, // All decisions (approve, edit, reject) allowed
      },
      // Individual tools can override this by specifying a "description" in their interrupt config
      descriptionPrefix: "Refund pending approval",
    }),
  ],
  checkpointer: new MemorySaver(),
});
async function main() {
  const rl = readLIne.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  while (true) {
    let intrupts = [];
  
    const query= await rl.question("You can start : ")
    if(query === '/bye') break;
    const response = await agent.invoke(
      intrupts.length ?
      new Command({resume:{
        [intrupts?.[0]?.id]:{
          decisons:[{type:query=='1'?"approve":"reject"}]
        }
      }}):
      {
        messages: [
          {
            role: "user",
            content:query
              // "Hey is there any refund requests?, I wanted to refund them asap.",
          },
        ],
      },
      { configurable: { thread_id: "1" } },
    );
    intrupts=[]

    let output = "";
    if (response?.__interrupt__?.length) {
      // console.log("coming....",response.__interrupt__[0])
      intrupts.push(response.__interrupt__[0]);
      output += response.__interrupt__[0].value.actionRequests[0].description + "\n\n";
      output += "Choose:\n";

      output += response.__interrupt__[0].value.reviewConfigs[0].allowedDecisions
          .filter((decison) => decison != "edit")
          .map((decison, ind) => `${ind + 1}. ${decison}`)
          .join("\n");
    }else{
      output += response.messages[response.messages.length-1].content;
    }
    console.log(output);
  }
  rl.close()
}
main();
