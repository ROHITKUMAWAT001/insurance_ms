"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, FileText, FileImage, File as FileIcon, Upload, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { formatDate } from "@/lib/utils";

type Document = {
  id: string;
  fileName: string;
  fileType: string;
  filePath: string;
  category: string | null;
  fileSize: number | null;
  uploadedAt: string;
};

const CATEGORY_LABELS: Record<string, string> = {
  IDENTITY: "Identity Document",
  POLICY: "Policy Document",
  CLAIM: "Claim Attachment",
  OTHER: "Other",
};

function iconFor(fileType: string) {
  if (fileType.includes("image")) return FileImage;
  if (fileType.includes("pdf")) return FileText;
  return FileIcon;
}

export function DocumentsSection({ documents }: { documents: Document[] }) {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [category, setCategory] = useState("IDENTITY");
  const inputRef = useRef<HTMLInputElement>(null);
  const { push } = useToast();
  const router = useRouter();

  async function uploadFile(file: File) {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", category);
    try {
      const res = await fetch("/api/documents", { method: "POST", body: formData });
      if (!res.ok) {
        const data = await res.json();
        push("error", data.error || "Upload failed");
      } else {
        push("success", `${file.name} uploaded successfully`);
        router.refresh();
      }
    } catch {
      push("error", "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed py-12 px-6 text-center ${
          dragOver ? "border-coral bg-coral-light/40" : "border-ink/15 bg-sand-100/50"
        }`}
      >
        <div className="h-14 w-14 rounded-2xl bg-coral-light text-coral-dark flex items-center justify-center">
          <Upload className="h-6 w-6" />
        </div>
        <div>
          <p className="font-semibold text-ink">Drag & drop a file here</p>
          <p className="text-sm text-stone-500">or click below to browse — PDF, JPG, PNG up to 10MB</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-ink/10 bg-white px-3.5 py-2 text-sm text-ink outline-none focus:ring-2 focus:ring-coral"
            aria-label="Document category"
          >
            <option value="IDENTITY">Identity Document</option>
            <option value="POLICY">Policy Document</option>
            <option value="CLAIM">Claim Attachment</option>
            <option value="OTHER">Other</option>
          </select>
          <Button
            variant="outline"
            size="sm"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            <ButtonSpinnerLabel loading={uploading}>{uploading ? "Uploading" : "Browse files"}</ButtonSpinnerLabel>
          </Button>
        </div>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) uploadFile(file);
            e.target.value = "";
          }}
        />
      </div>

      <ConfirmDialog
        open={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={async () => {
          if (!deletingId) return;
          try {
            const res = await fetch(`/api/documents/${deletingId}`, { method: "DELETE" });
            if (!res.ok) throw new Error();
            push("success", "Document deleted");
            router.refresh();
          } catch {
            push("error", "Failed to delete document");
          } finally {
            setDeletingId(null);
          }
        }}
        title="Delete Document"
        message="Are you sure you want to delete this document? This action cannot be undone."
        confirmLabel="Delete"
      />

      {documents.length === 0 ? (
        <EmptyState icon={FileText} title="No documents yet" description="Upload your identity proof and policy documents here." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc) => {
            const Icon = iconFor(doc.fileType);
            return (
              <div key={doc.id} className="rounded-2xl border border-ink/[0.06] bg-paper p-5 flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-sand-200 text-stone-700 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink truncate">{doc.fileName}</p>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {CATEGORY_LABELS[doc.category || "OTHER"]} · {formatDate(doc.uploadedAt)}{doc.fileSize ? ` · ${(doc.fileSize / 1024).toFixed(1)} KB` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a href={doc.filePath} download className="text-stone-500 hover:text-coral">
                    <Download className="h-4 w-4" />
                  </a>
                  <button
                    onClick={() => setDeletingId(doc.id)}
                    className="text-stone-500 hover:text-danger"
                    aria-label={`Delete ${doc.fileName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
