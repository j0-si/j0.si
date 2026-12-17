export function isDiscordLoginAvailable(): boolean {
  return !!process.env.DISCORD_CLIENT_ID && !!process.env.DISCORD_CLIENT_SECRET
}