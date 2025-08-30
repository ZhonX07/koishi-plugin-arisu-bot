import { Context, Schema } from 'koishi'

export async function bindmcfuser(ctx: Context, sessionUserId: string, fish: string) {
  await ctx.database.upsert('minecraftfish', [{
    fish,
    ownerid: sessionUserId,
  }])

}