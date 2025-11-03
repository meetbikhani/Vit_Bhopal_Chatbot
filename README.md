# VIT Bhopal Chatbot

This project is a chatbot for VIT Bhopal University that provides information to users about the university. It consists of a Next.js frontend and a FastAPI backend that uses LangChain and Google's Generative AI to provide answers based on university documents.

## Project Structure

```
.
├── backend/               # Python FastAPI backend
│   ├── backend.py         # FastAPI server
│   ├── main3.py           # LangChain + Gemini integration
│   └── faiss_index/       # Vector store for document retrieval
├── website/               # Next.js frontend
    └── ...                # Next.js app structure
```

## Setup Instructions

### Backend Setup

1. Make sure you have Python 3.10+ installed
2. Navigate to the backend directory:
```bash
cd backend
```

3. Create and activate a virtual environment:
```bash
python -m venv rag_env
source rag_env/bin/activate  # On Windows: rag_env\Scripts\activate
```

4. Install dependencies:
```bash
pip install fastapi uvicorn langchain langchain-community langchain-google-genai python-dotenv faiss-cpu pydantic
```

5. Create a `.env` file in the backend directory:
```
GOOGLE_API_KEY=your_gemini_api_key_here
```

6. Start the FastAPI server:
```bash
uvicorn backend:app --reload --port 8000
```

### Frontend Setup

1. Make sure you have Node.js 18+ installed
2. Navigate to the website directory:
```bash
cd website
```

3. Install dependencies:
```bash
npm install
```

4. Start the Next.js development server:
```bash
npm run dev
```

5. Open your browser and go to http://localhost:3000

## Key Features

- VIT Bhopal branded interface with university colors
- Real-time chat interaction
- Document-based question answering using RAG (Retrieval-Augmented Generation)
- Mobile-responsive design

## Technologies Used

- **Frontend**: Next.js, TypeScript, Tailwind CSS
- **Backend**: FastAPI, LangChain, FAISS
- **AI**: Google Generative AI (Gemini)