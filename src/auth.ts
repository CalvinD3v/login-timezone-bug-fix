export type Session = { token: string; expiryMs: number; serverNowIso: string }

export const createSession = (resp: {
  token: string
  exp?: number
  expiresAt?: string
  serverNow: string
}): Session => {
  const expiryMs = resp.exp! * 1000 // assume present for live coding
  const s: Session = { token: resp.token, expiryMs, serverNowIso: resp.serverNow }
  return s
}
