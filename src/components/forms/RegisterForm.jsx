import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input, Button, Select, ErrorMessage, Card } from '../common/UI'
import { validEmail, passwordKey } from '../../utils/helpers'
import { useAuth } from '../../context/AuthContext'
const empty = {
  name: '',
  email: '',
  password: '',
  age: '',
  country: '',
  gender: '',
  skills: [],
  about: '',
  remember: false,
  destination: 'Профиль',
}
function validate(data, register) {
  const errors = {}
  if (!validEmail(data.email)) errors.email = 'Введите корректный email'
  if (data.password.length < 6) errors.password = 'Минимум 6 символов'
  if (register) {
    if (!data.name.trim()) errors.name = 'Введите имя'
    if (Number(data.age) < 18) errors.age = 'Возраст от 18 лет'
    if (!data.country) errors.country = 'Выберите страну'
    if (!data.gender) errors.gender = 'Выберите вариант'
    if (!data.skills.length) errors.skills = 'Выберите хотя бы один навык'
  }
  return errors
}
export default function RegisterForm({ register = false }) {
  const [data, setData] = useState(empty)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(null)
  const [busy, setBusy] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  function change(name, value) {
    const next = { ...data, [name]: value }
    setData(next)
    setErrors({ ...errors, [name]: validate(next, register)[name], account: '' })
  }
  function field(name) {
    return { value: data[name], error: errors[name], onChange: (e) => change(name, e.target.value) }
  }
  function handleReset() {
    setData(empty)
    setErrors({})
    setSuccess(null)
  }
  async function submit(event) {
    event.preventDefault()
    const issues = validate(data, register)
    setErrors(issues)
    if (Object.keys(issues).length) return
    setBusy(true)
    try {
      const email = data.email.trim().toLowerCase()
      const key = 'sora:account:' + email
      const account = JSON.parse(localStorage.getItem(key))
      if (register) {
        if (account) return setErrors({ account: 'Этот email уже зарегистрирован' })
        const { password, remember, destination, ...info } = data
        const profile = { ...info, email, role: 'Покупатель', avatarUrl: 'sun.svg' }
        const salt = crypto.randomUUID()
        const hash = await passwordKey(password, salt)
        localStorage.setItem(key, JSON.stringify({ profile, salt, hash }))
        login(profile)
        setSuccess(profile)
      } else {
        if (!account || account.hash !== (await passwordKey(data.password, account.salt)))
          return setErrors({ account: 'Неверный email или пароль' })
        login(account.profile, data.remember)
        navigate(data.destination === 'Профиль' ? '/profile' : '/cart')
      }
    } catch {
      setErrors({ account: 'Откройте сайт на localhost и разрешите хранение данных.' })
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="narrow">
      <h1>{register ? 'Регистрация' : 'Вход'}</h1>
      {success ? (
        <Card title="Форма успешно отправлена">
          <h3>Данные пользователя</h3>
          <p>
            {success.name} · {success.email} · {success.age} · {success.country} · {success.gender}
          </p>
          <p>
            {success.skills.join(', ')} · {success.about}
          </p>
          <div className="row">
            <Link className="btn" to="/profile">
              В профиль
            </Link>
            <Button variant="secondary" onClick={handleReset}>
              Очистить форму
            </Button>
          </div>
        </Card>
      ) : (
        <form onSubmit={submit} noValidate>
          <p>
            Учебный аккаунт на этом устройстве. Используйте вымышленные данные и отдельный пароль.
          </p>
          {register && <Input label="Имя" {...field('name')} />}
          <Input label="Email" type="email" autoComplete="email" {...field('email')} />
          <Input
            label="Пароль"
            type="password"
            autoComplete={register ? 'new-password' : 'current-password'}
            {...field('password')}
          />
          {register ? (
            <>
              <Input label="Возраст" type="number" {...field('age')} />
              <Select
                label="Страна"
                options={[
                  '',
                  'Казахстан',
                  'Кыргызстан',
                  'Узбекистан',
                  'Россия',
                  'Япония',
                  'Другая',
                ]}
                {...field('country')}
              />
              <div className="row">
                Пол{' '}
                {['Ж', 'М', 'Не указывать'].map((g) => (
                  <label key={g}>
                    <input
                      type="radio"
                      name="gender"
                      checked={data.gender === g}
                      onChange={() => change('gender', g)}
                    />
                    {g}
                  </label>
                ))}
              </div>
              <ErrorMessage message={errors.gender} />
              <div className="row">
                Навыки{' '}
                {['Рисование', 'Каллиграфия', 'Дизайн', 'React'].map((s) => (
                  <label key={s}>
                    <input
                      type="checkbox"
                      checked={data.skills.includes(s)}
                      onChange={(e) =>
                        change(
                          'skills',
                          e.target.checked
                            ? [...data.skills, s]
                            : data.skills.filter((x) => x !== s),
                        )
                      }
                    />
                    {s}
                  </label>
                ))}
              </div>
              <ErrorMessage message={errors.skills} />
              <label className="field">
                О себе
                <textarea value={data.about} onChange={(e) => change('about', e.target.value)} />
              </label>
            </>
          ) : (
            <>
              <Select
                label="После входа"
                options={['Профиль', 'Корзина']}
                {...field('destination')}
              />
              <label>
                <input
                  type="checkbox"
                  checked={data.remember}
                  onChange={(e) => change('remember', e.target.checked)}
                />
                Запомнить меня
              </label>
            </>
          )}
          <ErrorMessage message={errors.account} />
          <div className="row">
            <Button type="submit" disabled={busy}>
              {register ? 'Зарегистрироваться' : 'Войти'}
            </Button>
            <Button variant="secondary" onClick={handleReset}>
              Сбросить
            </Button>
          </div>
          <Link to={register ? '/login' : '/register'}>
            {register ? 'Уже есть аккаунт? Войти' : 'Создать аккаунт →'}
          </Link>
        </form>
      )}
    </div>
  )
}
