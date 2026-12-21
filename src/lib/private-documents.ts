import "server-only";

import { cookies } from "next/headers";
import { hashSecret, isSessionValid, SESSION_COOKIE, supabaseAdmin } from "@/lib/access";
import { documentIds, type AvailableDocument } from "@/lib/documents";

const BUCKET = "application-documents";
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const FILE_PATTERN = /^(cv|diploma|transcript|references)\.([a-z]{2,3})\.pdf$/;

export async function hasDocumentAccess(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? isSessionValid(hashSecret(token)) : false;
}

export async function listPrivateDocuments(): Promise<AvailableDocument[]> {
  const client = supabaseAdmin();
  const bucket = await client.storage.getBucket(BUCKET);
  if (bucket.error) throw bucket.error;
  if (!bucket.data || bucket.data.public !== false) {
    throw new Error("Document bucket must exist and be private.");
  }

  const listing = await client.storage.from(BUCKET).list("", { limit: 1000 });
  if (listing.error) throw listing.error;
  if (listing.data.length >= 1000) throw new Error("Document bucket contains too many objects.");

  const documents: AvailableDocument[] = [];
  for (const file of listing.data) {
    const match = FILE_PATTERN.exec(file.name);
    if (!match) continue;
    const id = documentIds.find((candidate) => candidate === match[1]);
    if (!id) throw new Error("Unrecognized document category.");
    if (typeof file.metadata?.size !== "number" || file.metadata.size > MAX_FILE_BYTES) {
      throw new Error(`Document ${id} has an invalid size or exceeds the 10 MB limit.`);
    }
    if (documents.some((document) => document.id === id)) {
      throw new Error(`More than one PDF exists for document category: ${id}`);
    }
    documents.push({ id, language: match[2] });
  }
  return documents.sort((a, b) => documentIds.indexOf(a.id) - documentIds.indexOf(b.id));
}

export async function readPrivateDocument(document: AvailableDocument): Promise<Uint8Array> {
  const path = `${document.id}.${document.language}.pdf`;
  const { data, error } = await supabaseAdmin().storage.from(BUCKET).download(path);
  if (error) throw error;
  if (data.size > MAX_FILE_BYTES) throw new Error(`Document ${document.id} exceeds the 10 MB limit.`);

  const bytes = new Uint8Array(await data.arrayBuffer());
  if (new TextDecoder().decode(bytes.subarray(0, 5)) !== "%PDF-") {
    throw new Error(`Document ${document.id} is not a PDF.`);
  }
  return bytes;
}
