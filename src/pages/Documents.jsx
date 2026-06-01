import { useEffect, useState } from "react";
import { getFiles, deleteFile } from "../api/uploadApi";

import {
  FileText,
  Search,
  Trash2,
  Eye,
} from "lucide-react";

export default function Documents() {
  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const response = await getFiles();
      setFiles(response.data.files || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (fileName) => {
    try {
      await deleteFile(fileName);
      fetchFiles();
    } catch (error) {
      console.error(error);
    }
  };

  const getFileType = (fileName) => {
    const ext = fileName.split(".").pop();

    if (
      ["png", "jpg", "jpeg", "gif", "webp"].includes(ext)
    )
      return "Image";

    if (ext === "pdf") return "PDF";

    if (
      ["xls", "xlsx", "csv"].includes(ext)
    )
      return "Excel";

    return "Document";
  };

  const filteredFiles = files.filter((file) =>
    file.fileName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Documents
          </h1>

          <p className="text-slate-400 mt-2">
            Manage uploaded documents
          </p>
        </div>

        <div className="bg-indigo-600 px-5 py-3 rounded-xl text-white font-semibold">
          Total Files: {files.length}
        </div>
      </div>

      {/* Search */}

      <div className="relative mb-6">
        <Search
          size={18}
          className="absolute left-4 top-4 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search documents..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            w-full
            pl-12
            pr-4
            py-3
            rounded-xl
            bg-slate-900
            border
            border-slate-800
            text-white
            outline-none
          "
        />
      </div>

      {/* Table */}

      <div
        className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-800
          bg-slate-900
        "
      >
        {/* Table Header */}

        <div
          className="
            grid
            grid-cols-4
            gap-4
            bg-slate-800
            p-4
            text-slate-300
            font-semibold
          "
        >
          <div>File Name</div>
          <div>Type</div>
          <div>Size</div>
          <div>Actions</div>
        </div>

        {/* Data */}

        {filteredFiles.map((file, index) => (
          <div
            key={index}
            className="
              grid
              grid-cols-4
              gap-4
              items-center
              p-4
              border-t
              border-slate-800
            "
          >
            <div className="flex items-center gap-3 text-white">
              <FileText size={18} />
              {file.fileName}
            </div>

            <div>
              <span
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-indigo-500/20
                  text-indigo-400
                  text-sm
                "
              >
                {getFileType(file.fileName)}
              </span>
            </div>

            <div className="text-slate-300">
  {file.size}
</div>

            <div className="flex gap-3">
              <a
                href={file.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="
                  flex
                  items-center
                  gap-2
                  bg-green-600
                  px-3
                  py-2
                  rounded-lg
                  text-white
                "
              >
                <Eye size={16} />
                View
              </a>

              <button
                onClick={() =>
                  handleDelete(file.fileName)
                }
                className="
                  flex
                  items-center
                  gap-2
                  bg-red-600
                  px-3
                  py-2
                  rounded-lg
                  text-white
                "
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}

        {filteredFiles.length === 0 && (
          <div className="p-10 text-center text-slate-400">
            No documents found
          </div>
        )}
      </div>
    </div>
  );
}