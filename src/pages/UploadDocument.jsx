import { useState } from "react";
import axios from "axios";

export default function UploadDocument() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("file", file);

      const response = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setMessage(response.data.message || "Upload Successful");

      console.log(response.data);
    } catch (error) {
      console.error(error);

      setMessage("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div
        className="
          max-w-2xl
          mx-auto
          rounded-3xl
          border
          border-slate-800
          bg-slate-900
          p-8
        "
      >
        <h1 className="text-3xl font-bold text-white">
          Upload Document
        </h1>

        <p className="mt-2 text-slate-400">
          Upload PDF, Image or Excel files
        </p>

        <div className="mt-8">
          <input
            type="file"
            onChange={handleFileChange}
            className="
              block
              w-full
              text-white
              border
              border-slate-700
              rounded-xl
              p-3
              bg-slate-800
            "
          />
        </div>

        {file && (
          <div
            className="
              mt-4
              rounded-xl
              bg-slate-800
              p-4
              text-slate-300
            "
          >
            <p>
              <strong>File:</strong>{" "}
              {file.name}
            </p>

            <p>
              <strong>Size:</strong>{" "}
              {(file.size / 1024 / 1024).toFixed(2)}
              MB
            </p>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          className="
            mt-6
            w-full
            rounded-xl
            bg-indigo-600
            px-5
            py-3
            text-white
            font-semibold
            hover:bg-indigo-700
          "
        >
          {loading
            ? "Uploading..."
            : "Upload Document"}
        </button>

        {message && (
          <div
            className="
              mt-4
              rounded-xl
              bg-slate-800
              p-4
              text-green-400
            "
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}