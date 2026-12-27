export const productsUrl = 'api/products.json'
export const usersUrl = 'https://jsonplaceholder.typicode.com/users'
export async function request(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Ошибка ' + response.status)
  return response.json()
}
