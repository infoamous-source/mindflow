import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { DocumentEditor } from "./document-editor";
import type { Document } from "@/types/database";

interface DocumentPageProps {
  params: Promise<{ id: string }>;
}

export default async function DocumentPage({ params }: DocumentPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) notFound();

  const { data } = await supabase
    .from("documents")
    .select("*")
    .eq("id", id)
    .eq("owner_id", user.id)
    .single();

  if (!data) notFound();

  return <DocumentEditor initialDocument={data as unknown as Document} />;
}
