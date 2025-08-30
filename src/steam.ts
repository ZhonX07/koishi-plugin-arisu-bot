import { Context, Schema } from 'koishi'

export async function bindSteamID(ctx: Context, sessionUserId: string, steamID: string) {
  await ctx.database.upsert('steamid', [{
    id: sessionUserId,
    steamID,
  }])
  ctx.logger('steam-bind').info(`用户 ${sessionUserId} 绑定了 SteamID: ${steamID}`)
  return { steamID }
}