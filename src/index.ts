import { Context, Schema } from 'koishi'

import { bindSteamID } from './steam'

export const inject = ['database']

declare module 'koishi' {
  interface Tables {
    steamid: SteamBinding;
    minecraftfish: mcf;
  }
}

interface SteamBinding {
  id: string
  steamID: string
}
interface mcf {
  fish: string
  ownerid: string
}


export const name = 'arisu-bot-commonplug'

export interface Config {}

export const Config: Schema<Config> = Schema.object({})


export function apply(ctx: Context) {
  ctx.model.extend('steamid', {
    id: 'string',
    steamID: 'string',
  }, {
    primary: 'id',
  });
  ctx.model.extend('minecraftfish', {
    fish: 'string',
    ownerid: 'string',
  },)

  ctx.command('bind-steamid <steamID>', '绑定 Steam ID')
    .action(async ({ session }, steamID) => {
      const sessionUserId = session.userId
      await bindSteamID(ctx, sessionUserId, steamID)
      return `已绑定 Steam ID: ${steamID}`
    })

}
