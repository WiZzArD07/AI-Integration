# run.py
import uvicorn

if __name__ == "__main__":
    # The arguments here are the same as the command-line options
    uvicorn.run(
        "main:app",         # The path to your FastAPI app
        host="0.0.0.0",
        port=8000,
        reload=True         # Set to True for development to auto-reload on code changes
    )