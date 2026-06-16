# BG Remover

AI-powered background remover built with **Next.js**, **FastAPI**, and **Rembg**.

Users can upload an image, automatically remove the background using AI, preview the result, and download a transparent PNG.

## Features

* AI background removal
* Drag & Drop image upload
* PNG transparent output
* HD resolution preservation
* Modern responsive UI
* Loading indicator
* Download processed image

## Tech Stack

### Frontend

* Next.js 15
* React
* TypeScript
* Tailwind CSS
* React Dropzone

### Backend

* FastAPI
* Rembg
* ONNX Runtime
* Pillow

## Project Structure

```text
bg-remover/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── venv/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   ├── package.json
│   └── .env.local
│
├── .gitignore
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/bg-remover.git
cd bg-remover
```

---

## Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Create virtual environment:

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run backend:

```bash
uvicorn app:app --reload
```

Backend will be available at:

```text
http://localhost:8000
```

API Documentation:

```text
http://localhost:8000/docs
```

---

## Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create:

```text
.env.local
```

Add:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Run development server:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:3000
```

---

## API Endpoint

### Remove Background

```http
POST /remove-bg
```

Form Data:

```text
file: image
```

Response:

```text
PNG image with transparent background
```

---

## License

MIT License

## Author

Built by Amiya.
