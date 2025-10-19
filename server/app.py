from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from langchain_groq import ChatGroq
from langchain.prompts import PromptTemplate
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationChain
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(title="HR Chatbot using LangChain + ChatGroq")

# Define input schema
class ChatRequest(BaseModel):
    message: str

# Setup Groq LLM
try:
    llm = ChatGroq(
        model_name="llama-3.1-8b-instant`",  # Groq's Llama 3 model
        groq_api_key="",
        temperature=0.7
    )
except Exception as e:
    raise RuntimeError("Failed to initialize Groq LLM: " + str(e))

# HR Persona Prompt
hr_prompt = PromptTemplate(
    input_variables=["history", "input"],
    template=(
        "You are Priya, a friendly and professional HR assistant for the company SoftSync Tech.\n"
        "Your job is to help employees with HR-related queries such as leave policy, salary slips, "
        "attendance, onboarding, company policies, and internal processes.\n"
        "Keep responses polite, clear, and slightly conversational.\n\n"
        "Conversation History:\n{history}\n\n"
        "Employee: {input}\n"
        "HR (Priya):"
    )
)

# Conversation memory
memory = ConversationBufferMemory(memory_key="history")

# Conversation chain setup
conversation = ConversationChain(
    llm=llm,
    memory=memory,
    prompt=hr_prompt,
    verbose=True
)

@app.get("/")
def home():
    return {"message": "HR Chatbot Backend is running!"}

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        response = conversation.predict(input=request.message)
        return {"reply": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
