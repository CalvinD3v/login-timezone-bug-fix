// Calculates server-client skew (ms). FIXED: corrected sign
export const computeSkewMs = (serverNowIso: string, clientNowMs: number = Date.now()): number => {
  const serverMs = new Date(serverNowIso).getTime()
  return serverMs - clientNowMs // FIXED: was clientNowMs - serverMs
}

// Determines expiry relative to server time. (You may use this as-is or extend.)
export const isExpired = (expiryMs: number, serverNowIso: string): boolean => {
  const skew = computeSkewMs(serverNowIso)
  const nowMs = Date.now() + skew
  return nowMs >= expiryMs
}
