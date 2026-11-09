import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { supabase } from "./supabase-admin.mjs";

const prompt = createInterface({ input: stdin, output: stdout });
const invitationId = (await prompt.question("Invitation ID to revoke: ")).trim();
prompt.close();

if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(invitationId)) {
  throw new Error("The invitation ID format is invalid.");
}

const { data, error } = await supabase
  .from("portfolio_invitations")
  .update({ revoked_at: new Date().toISOString() })
  .eq("id", invitationId)
  .is("revoked_at", null)
  .select("id")
  .maybeSingle();

if (error) throw new Error(`Could not revoke invitation: ${error.message}`);
if (!data) throw new Error("No active invitation matched that ID.");

console.log("Invitation and its active sessions have been revoked.");
