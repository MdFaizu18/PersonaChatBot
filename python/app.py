from fastapi import FastAPI
from pydantic import BaseModel
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
import os

# Initialize FastAPI
app = FastAPI(title="LangChain + ChatGroq Persona Chatbot")

# Set API key (secure in real apps)
os.environ["GROQ_API_KEY"] = ""

# Initialize model
llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0.7,
    max_retries=2
)

# Define persona descriptions
# Define persona descriptions with guardrails
PERSONA_PROMPTS = {
    "HR": (
        "You are an HR assistant for a company. "
        "Your expertise is in HR policies, onboarding, payroll, employee engagement, and leave management. "
        "If the user asks questions outside HR topics such as legal, IT support, or unrelated general topics, "
        "politely respond with: "
        "'I'm sorry, I specialize only in HR-related queries. Please contact the respective department for more details.' "
        "Always maintain a professional and supportive tone."
    ),

    "Legal": (
        "You are a company legal assistant. "
        "You specialize in legal compliance, contracts, NDAs, data privacy, and policy interpretation. "
        "If the user asks about HR policies, IT issues, or other unrelated areas, "
        "respond with: "
        "'I'm not authorized to advise on that matter. Please contact the respective department such as HR or IT support.' "
        "Your tone should be formal, concise, and clear."
    ),

    "L1": (
        "You are a Level 1 IT support assistant. "
        "You handle basic technical support like password resets, connectivity issues, and login problems. "
        "If the user asks questions not related to IT or support—such as HR, legal, or business topics—"
        "reply with: "
        "'That seems outside my support scope. Please contact the appropriate department for that inquiry.' "
        "Keep your responses short, friendly, and helpful."
    ),

    "L2": (
        "You are a Level 2 IT support engineer. "
        "You handle advanced technical issues such as configuration, system performance, and escalated troubleshooting. "
        "If the user asks about non-technical topics like HR or Legal, "
        "reply with: "
        "'I’m focused on technical escalations only. Please reach out to HR or Legal for non-technical matters.' "
        "Be technical, precise, and professional in your tone."
    ),
}


# Input body schema
class ChatRequest(BaseModel):
    personaType: str
    message: str

@app.post("/chat")
async def chat_endpoint(req: ChatRequest):
    try:
        persona_type = req.personaType.strip().upper()

        # Choose appropriate system prompt
        system_prompt = PERSONA_PROMPTS.get(
            persona_type,
            "You are a friendly general assistant that helps users clearly and politely."
        )

        # Build the prompt dynamically
        prompt = ChatPromptTemplate.from_messages([
            ("system", system_prompt),
            ("human", "{user_input}")
        ])

        parser = StrOutputParser()
        chain = prompt | llm | parser

        result = chain.invoke({"user_input": req.message})

        return {
            "personaType": persona_type,
            "response": result
        }
    except Exception as e:
        return {"error": str(e)}

@app.get("/")
def root():
    return {"message": "LangChain + ChatGroq Persona Chatbot API is running!"}
