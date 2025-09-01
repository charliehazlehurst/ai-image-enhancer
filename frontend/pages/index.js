import { useState } from "react";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setOriginalImage(URL.createObjectURL(file));
      setEnhancedImage(null); // reset when new file is chosen
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch("http://127.0.0.1:8000/enhance", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Enhancement failed");

      const blob = await res.blob();
      setEnhancedImage(URL.createObjectURL(blob));
    } catch (error) {
      console.error(error);
      alert("Something went wrong during enhancement.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">AI Image Enhancer</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        disabled={!selectedFile || loading}
        className={`px-4 py-2 rounded-lg shadow 
          ${loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"} 
          text-white`}
      >
        {loading ? "Enhancing..." : "Enhance"}
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 w-full max-w-4xl">
        {originalImage && (
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-2">Original</h2>
            <img
              src={originalImage}
              alt="Original"
              className="rounded-lg shadow max-h-80 object-contain"
            />
          </div>
        )}

        {enhancedImage && (
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-2">Enhanced</h2>
            <img
              src={enhancedImage}
              alt="Enhanced"
              className="rounded-lg shadow max-h-80 object-contain"
            />

            <a
              href={enhancedImage}
              download="enhanced-image.jpg"
              className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow"
            >
              Download
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
