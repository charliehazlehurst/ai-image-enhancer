from fastapi import FastAPI, UploadFile, File
from fastapi.responses import FileResponse
import shutil
from pathlib import Path
from models.esrgan import ESRGANEnhancer

app = FastAPI()
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

# Initialize ESRGAN model once
enhancer = ESRGANEnhancer()

@app.post("/enhance")
async def enhance_image(file: UploadFile = File(...)):
    file_path = UPLOAD_DIR / file.filename
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    enhanced_path = UPLOAD_DIR / f"enhanced_{file.filename}"

    # Run ESRGAN enhancement
    enhancer.enhance(file_path, enhanced_path)

    return FileResponse(enhanced_path, media_type="image/jpeg")
