import { createHash, randomBytes } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { supabase } from "./supabase-admin.mjs";

const prompt = createInterface({ input: stdin, output: stdout });
const label = (await prompt.question("Company or invitation label: ")).trim();
prompt.close();

if (!label || label.length > 120) {
  throw new Error("Enter a label between 1 and 120 characters.");
}

const code = randomBytes(32).toString("base64url");
const codeHash = createHash("sha256").update(code).digest("hex");
const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
const { data, error } = await supabase
  .from("portfolio_invitations")
  .insert({
    label,
    code_hash: codeHash,
    expires_at: expiresAt,
  })
  .select("id")
  .single();

if (error) throw new Error(`Could not create invitation: ${error.message}`);

console.log("\nInvitation created. Copy this code now; it cannot be retrieved later:\n");
console.log(code);
console.log(`\nInvitation ID (keep this to revoke access): ${data.id}`);
console.log(`Expires: ${expiresAt}`);
