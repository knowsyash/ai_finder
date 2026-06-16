# Project Plan

## Electron
- Builds the desktop shell for the app and keeps everything local on the laptop.
- It receives the UI request from the user when the app opens or a search is typed.
- It sends actions to the React UI and the Python processing layer in a controlled flow.
- The outcome is a desktop app that feels native and can work with local files safely.

## React + TypeScript
- Builds the screen where the user searches, filters, previews, and opens screenshots.
- It takes input from Electron and user actions like folder select, search, and date range.
- It sends search requests to the backend and receives results to show in the interface.
- The outcome is a clean front end that is easy to maintain and easy to extend. 

## Python Backend
- Runs the AI processing work that is easier to manage in Python than in Electron.
- It takes image files, OCR text, and query requests from the app flow.
- It sends embeddings, extracted text, and search results back to the app layer.
- The outcome is a stable engine that powers indexing and search without heavy UI load.

## OpenCLIP or SigLIP
- Creates image embeddings so screenshots can be searched by meaning, not file name.
- It takes screenshot images from the Python backend after the folder scan begins.
- It sends vector embeddings to the search index for later matching and ranking.
- The outcome is visual search that can find similar screenshots even when names differ.

## PaddleOCR
- Reads text inside screenshots so error messages, code, and UI text become searchable.
- It takes screenshot images from the indexing pipeline after the image is loaded.
- It sends extracted text to SQLite and to the search layer for keyword matching.
- The outcome is stronger search quality because text and image content work together.

## SQLite
- Stores file paths, dates, folders, OCR text, status, and indexing metadata locally.
- It takes structured data from the Python backend after each screenshot is processed.
- It sends stored metadata back to the app when filters or history are needed.
- The outcome is a fast local database that supports date and folder filtering.

## FAISS or LanceDB
- Stores and searches image embeddings so the app can find the nearest visual matches.
- It takes vectors from the embedding model after each screenshot is indexed.
- It sends the best matches back to the backend when the user performs a search.
- The outcome is quick similarity search that powers the core screenshot finder feature.

## Optional GenAI Layer
- Adds natural language help only after the core screenshot search already works well.
- It receives the user query, OCR text, image matches, and metadata from the backend.
- It sends rewritten queries, reranking hints, short summaries, or chat answers back to the UI.
- The outcome is stronger GenAI features without making the base app depend on an LLM.

## RAG
- Uses OCR text, folder metadata, and top screenshot matches as retrieval context.
- It receives search results from SQLite and FAISS or LanceDB before answering.
- It sends grounded replies like why a screenshot matched or what text it contains.
- The outcome is answer quality based on local evidence instead of model guessing.

## Vector Search
- Finds screenshots by meaning through embeddings instead of file name matching.
- It receives vectors from OpenCLIP or SigLIP during indexing and query time.
- It sends the nearest matches to reranking, RAG, or the direct result screen.
- The outcome is fast content search that stays local and light for an RTX 3050.

## LangChain / LangGraph
- LangChain can connect the LLM, retrieval, OCR, and search tools if we need orchestration.
- LangGraph is useful only if the flow becomes multi-step, like rewrite, search, rerank, and answer.
- It receives structured steps from the app after the user query is understood.
- The outcome is optional workflow control for later growth, not a requirement for v1.

## LoRA
- Fine-tunes a small model only if screenshot-specific wording or domain language needs it.
- It receives a narrow training set from your own screenshots or labeled examples.
- It sends a customized model back into the optional LLM layer for better domain handling.
- The outcome is a specialist model, but only when base retrieval and prompting are not enough.

## Flow
- User opens the Electron app and selects a folder or starts a search.
- React sends the action to the Python backend through Electron.
- Python processes screenshots with OCR, embeddings, and metadata storage.
- SQLite and FAISS or LanceDB return the best results back to the UI.

## Outcome
- The project becomes a local AI screenshot finder with smart content search.
- It stays simple enough for an MVP and still supports GenAI growth later.
- It can later add chat, auto-tagging, and search explanation features.
- It gives a clear base for a strong desktop AI project on your laptop.
