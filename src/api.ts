import { mockData } from "./mockData"

export const login = async (username: string, password: string) => {
  // if (!username || !password) return;
  const serverNow = new Date(Date.now()).toISOString()
  const exp = Math.floor((Date.now() + 0.5 * 60 * 1000) / 1000) // 30 seconds from server time
  return { token: "mock.jwt", exp, serverNow, data: mockData }
}

export const refresh = async () => {
  const serverNow = new Date(Date.now()).toISOString()
  const exp = Math.floor((Date.now() + 0.5 * 60 * 1000) / 1000) // 30 seconds from server time
  return { token: "mock.jwt", exp, serverNow }
}
