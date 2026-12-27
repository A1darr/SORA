import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import App from '../App'
import products from '../../public/api/products.json'
const user = userEvent.setup()
function show(path = '/products') {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => products })
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}
const click = async (text) => user.click(await screen.findByText(text))
const type = async (label, text) => user.type(await screen.findByLabelText(label), text)
test('главная → каталог', async () => {
  show('/')
  await click('В каталог')
  expect(await screen.findByText('Блокнот Midori')).toBeVisible()
})
test('поиск', async () => {
  show()
  await screen.findByText('Пенал Aoi')
  await type('Поиск товара', 'midori')
  await waitFor(() => expect(screen.queryByText('Пенал Aoi')).toBeNull())
  expect(screen.getByText('Блокнот Midori')).toBeVisible()
})
test('товар', async () => {
  show()
  await click('Блокнот Midori')
  expect(await screen.findByText(products[0].description)).toBeVisible()
})
async function add() {
  await user.click(await screen.findByLabelText('Добавить в корзину · Блокнот Midori'))
  await user.click(screen.getByLabelText('Корзина'))
}
test('добавление', async () => {
  show()
  await add()
  expect(screen.getByText('Блокнот Midori')).toBeVisible()
})
test('удаление', async () => {
  show()
  await add()
  await click('Удалить')
  expect(screen.getByText('Корзина пуста')).toBeVisible()
})
test('избранное', async () => {
  show()
  await user.click(await screen.findByLabelText('Избранное · Блокнот Midori'))
  await user.click(screen.getByLabelText('Избранное'))
  expect(await screen.findByText('Блокнот Midori')).toBeVisible()
})
test('быстрый просмотр и Escape', async () => {
  show()
  await user.click(await screen.findByLabelText('Быстрый просмотр · Блокнот Midori'))
  expect(screen.getByRole('dialog')).toBeVisible()
  await user.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).toBeNull()
})
test('404', () => {
  show('/unknown')
  expect(screen.getByText('404')).toBeVisible()
})
test('гость', async () => {
  show('/profile/orders')
  expect(await screen.findByText('Вход')).toBeVisible()
})
test('валидация', async () => {
  show('/register')
  await click('Зарегистрироваться')
  expect(screen.getByText('Введите имя')).toBeVisible()
})
async function credentials() {
  await type('Email', 'test@example.org')
  await type('Пароль', '1234567')
}
async function register() {
  show('/register')
  await type('Имя', 'Алия')
  await credentials()
  await type('Возраст', '20')
  await user.selectOptions(screen.getByRole('combobox'), 'Казахстан')
  await click('Ж')
  await click('Дизайн')
  await click('Зарегистрироваться')
  await screen.findByText('Форма успешно отправлена', {}, { timeout: 3000 })
}
test('регистрация и кабинет', async () => {
  await register()
  await click('В профиль')
  expect(await screen.findByText('Привет, Алия!')).toBeVisible()
})
test('выход и вход', async () => {
  await register()
  await click('В профиль')
  await click('Выйти')
  await user.click(screen.getAllByText('Выйти').at(-1))
  await credentials()
  await click('Войти')
  expect(await screen.findByText('Кабинет', {}, { timeout: 3000 })).toBeVisible()
})
test('заказ', async () => {
  await register()
  await click('Каталог')
  await add()
  await click('Оформить заказ')
  expect(await screen.findByText('Мои заказы')).toBeVisible()
  expect(screen.getByText(/Midori · 1/)).toBeVisible()
})
test('конструктор', async () => {
  await register()
  await click('В профиль')
  await click('Конструктор форм')
  await click('Добавить поле')
  await user.click(screen.getByRole('button', { name: 'Предпросмотр' }))
  await type('Поле 1', 'Подарок')
  await user.click(screen.getByRole('button', { name: 'Отправить' }))
  expect(screen.getByText(/Подарок/)).toBeVisible()
})
