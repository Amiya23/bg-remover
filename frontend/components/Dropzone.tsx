"use client";

import { useDropzone } from "react-dropzone";

interface Props {
  onFileSelected: (file: File) => void;
}

export default function Dropzone({
  onFileSelected,
}: Props) {
  const {
    getRootProps,
    getInputProps,
    isDragActive,
  } = useDropzone({
    accept: {
      "image/*": [],
    },
    multiple: false,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles[0]) {
        onFileSelected(acceptedFiles[0]);
      }
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`
        h-72
        border-2
        border-dashed
        rounded-3xl
        flex
        items-center
        justify-center
        cursor-pointer
        transition-all
        duration-300
        ${
          isDragActive
            ? "border-blue-500 bg-blue-50 scale-[1.01]"
            : "border-gray-300 hover:border-blue-400"
        }
      `}
    >
      <input {...getInputProps()} />

      <div className="text-center">

        <h3 className="text-2xl font-bold mb-2">
          Drag & Drop Image
        </h3>

        <p className="text-gray-500">
          PNG, JPG, WEBP
        </p>

        <p className="text-sm text-gray-400 mt-2">
          atau klik untuk memilih file
        </p>
      </div>
    </div>
  );
}