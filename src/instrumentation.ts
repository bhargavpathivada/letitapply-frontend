export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { ensureAdminSeeded } = await import("@/lib/seed-admin");
    await ensureAdminSeeded().catch(console.error);
  }
}
