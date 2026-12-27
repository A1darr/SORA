export const money = (value) => value.toLocaleString('ru-RU') + ' ₸'
export const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
// Локальная учебная проверка. Для настоящего магазина нужен сервер.
export async function passwordKey(password, salt) {
  const bytes = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', bytes.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: bytes.encode(salt), iterations: 600000, hash: 'SHA-256' },
    key,
    256,
  )
  return Array.from(new Uint8Array(bits)).join('-')
}
