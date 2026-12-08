# RAG Document Chat

A modern RAG (Retrieval-Augmented Generation) system that allows you to upload documents and chat with them using AI.

## Features

- 📄 **Document Upload**: Support for PDF, DOCX, TXT, and MD files
- 🤖 **AI Chat**: Chat with your documents using GPT-4
- 🔍 **Semantic Search**: Find relevant content using vector embeddings
- 📚 **Source Citations**: View the document passages behind AI answers
- 💾 **Persistent Storage**: MongoDB for documents, Pinecone for vectors
- 🎨 **Modern UI**: Clean ChatGPT-style interface

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, AI SDK
- **Database**: MongoDB (documents), Pinecone (vectors)
- **AI**: OpenAI GPT-4, Text embeddings

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp env.template .env.local
   # Fill in your API keys
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open** [http://localhost:3000](http://localhost:3000)

## Usage

1. **Upload**: Go to the upload page and add your documents
2. **Process**: Wait for documents to be processed and embedded
3. **Chat**: Select a document and start asking questions

## Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key
- `MONGODB_URI` - MongoDB connection string
- `PINECONE_API_KEY` - Pinecone API key
- `PINECONE_INDEX_NAME` - Pinecone index name

## License

MIT# chat-with-pdf

