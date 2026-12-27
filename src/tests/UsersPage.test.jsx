import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import UsersPage from '../pages/UsersPage'
const users = ['Anna', 'Bob'].map((name, id) => ({ name, id, company: { name: 'Studio' } }))
const response = { ok: true, json: async () => users }
function show() {
  render(
    <MemoryRouter>
      <UsersPage />
    </MemoryRouter>,
  )
}
test('загрузка и результат', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(response)
  show()
  expect(screen.getByText('Загрузка...')).toBeVisible()
  expect(await screen.findByText('Anna')).toBeVisible()
})
test('ошибка и повтор', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ ok: false }).mockResolvedValue(response)
  show()
  expect(await screen.findByRole('alert')).toBeVisible()
  await userEvent.click(screen.getByText('Повторить запрос'))
  expect(await screen.findByText('Bob')).toBeVisible()
})
test('поиск без запроса', async () => {
  const api = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response)
  show()
  await userEvent.type(await screen.findByRole('textbox'), 'ann')
  await screen.findByText('Anna')
  await waitForGone()
  expect(api).toHaveBeenCalledTimes(1)
})
async function waitForGone() {
  await waitFor(() => expect(screen.queryByText('Bob')).toBeNull())
}
