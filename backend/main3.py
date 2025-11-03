import os

from langchain_community.embeddings import HuggingFaceEmbeddings

from langchain_community.document_loaders import PyPDFLoader
from pathlib import Path
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv

# Load environment variables from a .env file if present
load_dotenv()

# Ensure GOOGLE_API_KEY is available for langchain_google_genai
_api_key = os.getenv("GOOGLE_API_KEY")
if not _api_key:
    raise RuntimeError(
        "GOOGLE_API_KEY is not set. Create a Gemini API key in Google AI Studio and set it in your environment or a .env file."
    )

# Project paths (use absolute paths to avoid CWD issues)
BASE_DIR = Path(__file__).parent.resolve()
INDEX_DIR = BASE_DIR / "faiss_index"
PDF_PATH = BASE_DIR / "vit2.pdf"

def classify_query_intent(user_question):
    """Use LLM to classify if query is conversational or document-based"""
    chat = ChatGoogleGenerativeAI(model="gemini-2.5-flash")
    
    prompt = f"""
    You are a query classifier. Analyze the user's message and determine if it's:
    1. CONVERSATIONAL: Greetings, small talk, casual conversation, gratitude, farewells, or general chitchat
    2. DOCUMENT_BASED: Questions seeking specific information that would require document search
    
    Respond with ONLY one word: either "CONVERSATIONAL" or "DOCUMENT_BASED"
    
    User message: {user_question}
    
    Classification:
    """
    
    answer = chat.invoke(prompt)
    classification = answer.content.strip().upper()
    return classification

def handle_conversational_query(user_question):
    print("insider coversitaytionl query handler")
    """Handle greetings and casual conversation"""
    chat = ChatGoogleGenerativeAI(model="gemini-2.5-flash")
    
    prompt = f"""
    You are a helpful AI assistant with access to document search capabilities. 
    The user has sent a conversational message. Respond naturally and warmly.
    Let them know you're here to help them find information from documents when they need it.
    Keep it brief and friendly.
    
    User message: {user_question}
    
    Response:
    """
    
    answer = chat.invoke(prompt)
    print(answer)
    return answer.content

def read_pdf():
    """Build the FAISS index from the local PDF if it doesn't exist."""
    loader = PyPDFLoader(file_path=PDF_PATH)
    docs = loader.load()
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=400)
    chunks = text_splitter.split_documents(documents=docs)
    texts = [chunk.page_content for chunk in chunks]
    # embeddings = GoogleGenerativeAIEmbeddings(model="gemini-embedding-001")
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-mpnet-base-v2",
        model_kwargs={'device': 'cpu'},
        encode_kwargs={'normalize_embeddings': True}
    )
    vector_store = FAISS.from_texts(texts, embedding=embeddings)
    vector_store.save_local(str(INDEX_DIR))
    print(f"Indexing complete -> {INDEX_DIR}")


def search(user_question):
    try:
        print("inside search ", user_question)
        # embeddings = GoogleGenerativeAIEmbeddings(model="gemini-embedding-001")
        intent = classify_query_intent(user_question)
        print("intent " , intent)

        if intent == "CONVERSATIONAL":
            print("Handling conversational query...")
            return handle_conversational_query(user_question)
        

        embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-mpnet-base-v2",
        model_kwargs={'device': 'cpu'},
        encode_kwargs={'normalize_embeddings': True}
    )

        # Ensure the FAISS index exists; if not, build it once.
        index_faiss = INDEX_DIR / "index.faiss"
        index_pkl = INDEX_DIR / "index.pkl"
        if not (index_faiss.exists() and index_pkl.exists()):
            if not PDF_PATH.exists():
                raise FileNotFoundError(f"Missing PDF for indexing: {PDF_PATH}")
            print("FAISS index not found. Building it now from PDF...")
            read_pdf()

        db = FAISS.load_local(str(INDEX_DIR), embeddings, allow_dangerous_deserialization=True)
        docs = db.similarity_search(user_question)
        context = "\n\n---\n\n".join([doc.page_content for doc in docs])
        prompt = f"""
        Answer the question as detailed as possible from the provided context. Provide all relevant details. 
        If the answer is not in the provided context, respond exactly: "answer is not available in the context" — do not hallucinate.

        Context:
        {context}

        Question:
        {user_question}

        Answer:
        """
        chat = ChatGoogleGenerativeAI(model="gemini-2.5-flash")
        answer = chat.invoke(prompt)
        return answer.content
    except Exception as e:
        return str(e)

# print(search("tell me about Sukumar"))
# print(search("tell me about sheetal sharma "))

# read_pdf()
