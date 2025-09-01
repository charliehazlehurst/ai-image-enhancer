import cv2
import numpy as np
import torch
from torchvision.transforms.functional import to_tensor, to_pil_image
from pathlib import Path

# Simple ESRGAN model wrapper using a pre-trained model
# Pretrained weights: https://github.com/xinntao/Real-ESRGAN

class ESRGANEnhancer:
    def __init__(self, model_path: str = None):
        # Lazy import to avoid issues if torch isn't available everywhere
        from realesrgan import RealESRGANer  

        if model_path is None:
            # Use default pretrained weights for x4 upscaling
            model_path = "weights/RealESRGAN_x4plus.pth"

        self.model = RealESRGANer(
            scale=4,
            model_path=model_path,
            dni_weight=None,
            half=False
        )

    def enhance(self, input_path: Path, output_path: Path):
        img = cv2.imread(str(input_path), cv2.IMREAD_COLOR)
        if img is None:
            raise ValueError("Could not load image")

        output, _ = self.model.enhance(img, outscale=4)
        cv2.imwrite(str(output_path), output)
        return output_path
