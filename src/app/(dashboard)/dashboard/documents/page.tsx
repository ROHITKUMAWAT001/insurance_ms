import Image from "next/image";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DocumentsSection } from "@/components/dashboard/DocumentsSection";

export default async function CustomerDocumentsPage() {
  const session = await getSession();
  const documents = await prisma.document.findMany({
    where: { customerId: session!.userId },
    orderBy: { uploadedAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src="/visuals/16x9/document-vault-scene-16x9.png"
          alt=""
          fill
          className="object-cover"
        />
        <div className="relative px-6 py-10 sm:px-10 sm:py-14 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/40">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Documents</h1>
          <p className="text-stone-600 mt-1 max-w-md">Upload and manage your identity and policy documents.</p>
        </div>
      </div>
      <DocumentsSection
        documents={documents.map((d) => ({ ...d, uploadedAt: d.uploadedAt.toISOString() }))}
      />
    </div>
  );
}
