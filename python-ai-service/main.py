# main.py
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image
import io

# --- MODEL LOADING ---
# Load the pre-trained model and processor from Hugging Face
# This happens only once when the server starts
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-large")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-large")
print("✅ AI Model Loaded Successfully!")

# --- API SETUP ---
app = FastAPI()

# Allow requests from your React frontend (and other origins if needed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allows all origins
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods
    allow_headers=["*"], # Allows all headers
)


@app.post("/generate-caption")
async def generate_caption(image_file: UploadFile = File(...)):
    """
    Receives an image file, processes it, and returns a generated caption.
    """
    try:
        # Read the image file from the request
        request_object_content = await image_file.read()
        img = Image.open(io.BytesIO(request_object_content)).convert("RGB")

        # --- AI CAPTION GENERATION ---
        # Process the image and generate the caption
        inputs = processor(images=img, return_tensors="pt")
        outputs = model.generate(**inputs, max_new_tokens=50)
        caption = processor.decode(outputs[0], skip_special_tokens=True)

        print(f"Generated Caption: {caption}")
        return {"caption": caption}

    except Exception as e:
        print(f"Error processing image: {e}")
        return {"error": "Failed to generate caption."}, 500