import os
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

def main():
    # 1. Setup API key
    os.environ["GROQ_API_KEY"] = ""
    # optionally you can pass api_key explicitly when creating the model (see docs)

    # 2. Instantiate the Groq chat model
    llm = ChatGroq(
        model="openai/gpt-oss-20b",  # you can change to whichever model you want that's supported
        temperature=0.7,
        max_retries=2
    )

    # 3. Create a simple prompt template for chat
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a friendly assistant. Respond helpfully to the user."),
        ("human", "{user_input}")
    ])

    # 4. Output parser — here we just parse raw text
    parser = StrOutputParser()

    # 5. Chat loop
    print("Welcome to the LangChain + Groq chat (type ‘quit’ to exit).")
    while True:
        user_input = input("You: ")
        if user_input.lower().strip() in {"quit", "exit"}:
            print("Goodbye!")
            break

        # Build the chain
        chain = prompt | llm | parser
        result = chain.invoke({"user_input": user_input})

        # Directly print the result since it's a string
        print("Assistant:", result)

if __name__ == "__main__":
    main()
