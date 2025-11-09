# Company RAG Chatbot

A Retrieval Augmented Generation (RAG) chatbot implementation that allows processing and querying company documents using advanced language models.

## Features

- PDF document processing and indexing
- Vector storage using Pinecone
- Support for multiple embedding models:
  - Google Generative AI (Gemini)
  - OpenAI (commented implementation available)
- Chunked text processing for optimal retrieval
- Configurable chunk sizes and overlap

## Setup

1. Ensure you have the necessary API keys in your environment:
   - `GEMINI_API_KEY` - for Google Generative AI
   - `PINECONE_API_KEY` - for Pinecone vector database
   - `PINECONE_INDEX_NAME` - name of your Pinecone index
   - `OPENAI_API_KEY` (optional) - if using OpenAI embeddings

## Project Structure

- `prepare.js` - Handles document processing, text splitting, and vector store indexing
- `rag.js` - RAG implementation for question answering
- `chat.js` - Chat interface implementation

## Dependencies

- `@langchain/community` - For document loading and processing
- `@langchain/textsplitters` - For text chunking
- `@langchain/google-genai` - For Google's Generative AI embeddings
- `@pinecone-database/pinecone` - For vector storage
- `@langchain/pinecone` - For Pinecone integration with LangChain

## Usage

1. First, prepare your documents by indexing them:
```javascript
await indexTheDocument('path/to/your/document.pdf');
```

2. The system will:
   - Load the PDF
   - Split it into manageable chunks
   - Generate embeddings
   - Store them in Pinecone

The chatbot can then use these indexed documents to provide context-aware responses to queries about your company documents.