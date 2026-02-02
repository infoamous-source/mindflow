import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DashboardContent } from "./dashboard-content";
import type { DocumentMeta } from "@/stores/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: documents } = await supabase
    .from("documents")
    .select("id, title, icon, updated_at, parent_id")
    .eq("owner_id", user.id)
    .order("updated_at", { ascending: false });

  return (
    <DashboardContent
      initialDocuments={(documents ?? []) as unknown as DocumentMeta[]}
    />
  );
}
