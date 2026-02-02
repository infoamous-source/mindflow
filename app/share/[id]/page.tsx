import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { ShareView } from "./share-view";
import type { Document } from "@/types/database";

interface SharePageProps {
  params: Promise<{ id: string }>;
}

export default async function SharePage({ params }: SharePageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("documents")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .single();

  if (!data) notFound();

  return <ShareView document={data as unknown as Document} />;
}
