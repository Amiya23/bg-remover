"use client";

import { useState } from "react";
import Dropzone from "@/components/Dropzone";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = (selectedFile: File) => {
    if (selectedFile.size > 10 * 1024 * 1024) {
      alert("Ukuran file maksimal 10MB");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult("");
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/remove-bg`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Gagal memproses gambar");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      setResult(url);
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat memproses gambar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
  className={
    darkMode
      ? `
        min-h-screen
        bg-gradient-to-br
        from-slate-950
        via-slate-900
        to-black
        text-white
        p-6 md:p-10
      `
      : `
        min-h-screen
        bg-gradient-to-br
        from-slate-50
        via-blue-50
        to-purple-100
        p-6 md:p-10
      `
  }
>
      <div className="max-w-7xl mx-auto">
        {/* HERO */}
        <div className="text-center mb-12">
          <span
            className="
            inline-block
            px-4
            py-2
            rounded-full
            bg-blue-100
            text-blue-700
            font-medium
            mb-6
          "
          >
            AI Powered Background Removal
          </span>

          <h1
            className="
            text-5xl
            md:text-7xl
            font-extrabold
            tracking-tight
            mb-6
          "
          >
            Remove Background
            <span className="text-blue-600"> Instantly</span>
          </h1>

          <p
            className="
            text-gray-600
            text-lg
            md:text-xl
            max-w-2xl
            mx-auto
          "
          >
            Upload any image and let AI remove the background
            automatically with professional-quality results.
          </p>
        </div>

        <div className="flex justify-center mb-8">
  <button
    onClick={() => setDarkMode(!darkMode)}
    className="
      px-4
      py-2
      rounded-xl
      bg-black
      text-white
      dark:bg-white
      dark:text-black
    "
  >
    {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
  </button>
</div>

        {/* STATS */}
        <div className="flex justify-center gap-6 md:gap-16 mb-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold">10K+</h3>
            <p className="text-gray-500">Images</p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold">HD</h3>
            <p className="text-gray-500">Output</p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold">3s</h3>
            <p className="text-gray-500">Processing</p>
          </div>
        </div>

        {/* UPLOAD CARD */}
        <div
  className={`
    rounded-3xl
    shadow-xl
    ${
      darkMode
        ? "bg-slate-900 text-white"
        : "bg-white"
    }
  `}
>
          <Dropzone
            onFileSelected={(file) => {
              handleFile(file);
            }}
          />

          {preview && (
            <button
              onClick={handleUpload}
              disabled={loading}
              className="
                mt-6
                w-full
                py-4
                rounded-2xl
                text-lg
                font-bold
                text-white
                bg-gradient-to-r
                from-blue-600
                to-purple-600
                hover:scale-[1.01]
                transition-all
                duration-300
                shadow-xl
                disabled:opacity-50
              "
            >
              {loading
                ? "Processing..."
                : "Remove Background"}
            </button>
          )}

          {loading && (
            <div className="text-center mt-8">
              <div
                className="
                  animate-spin
                  h-12
                  w-12
                  border-4
                  border-blue-600
                  border-t-transparent
                  rounded-full
                  mx-auto
                "
              />

              <p className="mt-4 text-gray-600">
                AI sedang memproses gambar...
              </p>
            </div>
          )}
        </div>

        {/* PREVIEW */}
        {(preview || result) && (
          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            {preview && (
              <div
                className="
                bg-white
                rounded-3xl
                shadow-xl
                overflow-hidden
              "
              >
                <div className="p-5 border-b">
                  <h2 className="font-bold text-xl">
                    Original
                  </h2>
                </div>

                <div className="p-4">
                  <img
                    src={preview}
                    alt="Original"
                    className="
                      w-full
                      rounded-2xl
                    "
                  />
                </div>
              </div>
            )}

            {result && (
              <div
                className="
                bg-white
                rounded-3xl
                shadow-xl
                overflow-hidden
              "
              >
                <div className="p-5 border-b">
                  <h2 className="font-bold text-xl">
                    Result
                  </h2>
                </div>

                <div className="p-4">
                  <div
                    className="
                      rounded-2xl
                      p-4
                      bg-[linear-gradient(45deg,#f0f0f0_25%,transparent_25%),linear-gradient(-45deg,#f0f0f0_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f0f0f0_75%),linear-gradient(-45deg,transparent_75%,#f0f0f0_75%)]
                      bg-[length:20px_20px]
                      bg-[position:0_0,0_10px,10px_-10px,-10px_0px]
                    "
                  >
                    <img
                      src={result}
                      alt="Result"
                      className="w-full"
                    />
                  </div>

                  <a
                    href={result}
                    download="result.png"
                    className="
                      block
                      mt-5
                      text-center
                      py-4
                      rounded-2xl
                      font-bold
                      text-white
                      bg-gradient-to-r
                      from-emerald-500
                      to-green-600
                      hover:scale-[1.01]
                      transition-all
                      shadow-lg
                    "
                  >
                    ⬇ Download PNG
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}