import { existsSync } from 'node:fs'
import { join } from 'node:path'

export function hasPublicAsset(asset: string) {
  return existsSync(join(process.cwd(), 'public', asset))
}
