import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { Button } from "@/components/ui/button";

interface UploadedFile {
  name: string;
  size: number;
  status: "processing" | "completed";
}

export default function UploadPage() {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleUpload = async (file: File) => {
    const newFile: UploadedFile = {
      name: file.name,
      size: file.size,
      status: "processing",
    };

    setFiles((prev) => [...prev, newFile]);

    // 👉 Connect this to FastAPI later
    // const form = new FormData();
    // form.append("file", file);
    // await fetch("/api/upload", { method: "POST", body: form });

    // Simulate processing
    setTimeout(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.name === file.name ? { ...f, status: "completed" } : f,
        ),
      );
    }, 1800);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Knowledge Base</h2>

      <FileUpload onUpload={handleUpload} />

      {/* Uploaded Files */}
      <div className="mt-6 space-y-3">
        <h3 className="text-lg font-medium">Uploaded Documents</h3>

        {files.length === 0 && (
          <p className="text-gray-500 text-sm">No files uploaded yet.</p>
        )}

        {files.map((file, idx) => (
          <div
            key={idx}
            className="p-3 bg-white rounded shadow flex justify-between items-center border"
          >
            <div>
              <p className="font-medium">{file.name}</p>
              <p className="text-xs text-gray-600">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>

            <div className="text-sm">
              {file.status === "processing" ? (
                <span className="text-yellow-600 font-medium">
                  Processing...
                </span>
              ) : (
                <span className="text-green-600 font-medium">Ready ✓</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
