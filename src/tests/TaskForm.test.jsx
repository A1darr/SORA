import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Tasks from '../pages/Tasks'
const input = () => screen.getByPlaceholderText('Новая задача')
const user = userEvent.setup()
const click = (text) => user.click(screen.getByText(text))
async function add(text = 'Learn React Testing') {
  await user.type(input(), text)
  await click('Добавить')
}
beforeEach(() => render(<Tasks email="test" />))
test('видно поле', () => expect(input()).toBeVisible())
test('кнопка', () => expect(screen.getByRole('button', { name: 'Добавить' })).toBeVisible())
test('пустой список', () => expect(screen.getByText('Задач пока нет')).toBeVisible())
test('пробелы', async () => {
  await add('  ')
  expect(screen.queryByRole('checkbox')).toBeNull()
})
test('создание', async () => {
  await add()
  expect(screen.getByText('Learn React Testing')).toBeVisible()
})
test('очистка ввода', async () => {
  await add()
  expect(input()).toHaveValue('')
})
test('выполнение', async () => {
  await add()
  await click('Learn React Testing')
  expect(screen.getByRole('checkbox')).toBeChecked()
})
test('удаление', async () => {
  await add()
  await click('Удалить')
  expect(screen.queryByText('Learn React Testing')).toBeNull()
})
test.each([
  ['Active', 2],
  ['Completed', 1],
  ['All', 3],
])('три задачи · %s', async (filter, count) => {
  for (const name of ['One', 'Two', 'Three']) await add(name)
  await click('One')
  await click(filter)
  expect(screen.getAllByRole('checkbox')).toHaveLength(count)
  expect(Boolean(screen.queryByText('One'))).toBe(filter !== 'Active')
})
test('полный цикл', async () => {
  await add()
  await click('Learn React Testing')
  await click('Active')
  expect(screen.queryByText('Learn React Testing')).toBeNull()
  await click('Completed')
  expect(screen.getByText('Learn React Testing')).toBeVisible()
  await click('Удалить')
  await click('All')
  expect(screen.getByText('Задач пока нет')).toBeVisible()
})
