AI Image Enhancer 🖼️✨

AI-powered web application that enhances and upscales images using Real-ESRGAN
.
Built with FastAPI (backend) and React + Tailwind (frontend).

🚀 Features

🔍 Image Upscaling – Increase image resolution while preserving quality.

🎨 Image Enhancement – Sharpen and clean images with AI.

⚡ FastAPI Backend – Efficient and scalable Python API.

💻 Modern Frontend – React + Tailwind UI with drag-and-drop image upload.

📦 Model Integration – Uses Real-ESRGAN models for super-resolution.

📂 Project Structure
ai-image-enhancer/
│── backend/          # FastAPI server
│   ├── main.py       # API entry point
│   ├── models/       # ML models (Real-ESRGAN)
│   ├── routes/       # API routes
│   ├── weights/      # Pretrained weights
│── frontend/         # React + Tailwind frontend
│   ├── src/          # Components & pages
│   ├── public/       # Static assets
│── requirements.txt  # Backend dependencies
│── README.md         # Project documentation

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/charliehazlehurst/ai-image-enhancer.git
cd ai-image-enhancer

2️⃣ Backend Setup (FastAPI + Real-ESRGAN)
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate   # Mac/Linux

pip install --upgrade pip
pip install -r requirements.txt


Run backend server:

uvicorn main:app --reload


Server runs on: http://127.0.0.1:8000

3️⃣ Frontend Setup (React + Tailwind)
cd frontend
npm install
npm run dev


Frontend runs on: http://localhost:5173

🧪 Usage

Open the frontend in your browser.

Upload an image via the drag-and-drop UI.

Choose enhancement options (upscale, denoise, sharpen).

Download the improved image 🎉.

🛠️ Tech Stack

Backend: FastAPI, Python, Real-ESRGAN, Pillow

Frontend: React, Tailwind CSS, ShadCN UI

AI Models: Real-ESRGAN pretrained weights

🤝 Contributing

Contributions are welcome!

Fork the repo

Create a new branch (feature/my-feature)

Commit changes

Open a Pull Request 🚀

📜 License

This project is licensed under the MIT License.
See the LICENSE
 file for details.

🌟 Acknowledgements

Real-ESRGAN

FastAPI

React + Tailwind
