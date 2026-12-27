import { useState, useRef, useImperativeHandle, forwardRef } from 'react'
import { useForm, FormProvider } from '../context/FormProvider'
import { Input, Select, Button, Card } from '../components/common/UI'
import { validEmail } from '../utils/helpers'
const CustomInput = forwardRef(function CustomInput(props, ref) {
  const input = useRef()
  useImperativeHandle(
    ref,
    () => ({
      focus() {
        input.current.focus()
      },
      clear() {
        input.current.value = ''
      },
      getValue() {
        return input.current.value
      },
    }),
    [],
  )
  return <Input ref={input} {...props} />
})
function FormTitle() {
  const title = useRef()
  const [name, setName] = useState('Заявка на подарок')
  return (
    <>
      <h2>{name}</h2>
      <CustomInput ref={title} label="Название формы" defaultValue={name} />
      <div className="row">
        <button onClick={() => title.current.focus()}>Фокус</button>
        <button onClick={() => title.current.clear()}>Очистить</button>
        <button onClick={() => setName(title.current.getValue() || 'Без названия')}>
          Показать название
        </button>
      </div>
    </>
  )
}
function FieldEditor({ field }) {
  const { update, remove } = useForm()
  return (
    <div className="row line">
      <Input
        label="Название поля"
        value={field.label}
        onChange={(e) => update(field.id, { label: e.target.value })}
      />
      <Select
        label="Тип"
        options={['text', 'email', 'number', 'select']}
        value={field.type}
        onChange={(e) => update(field.id, { type: e.target.value })}
      />
      <label>
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e) => update(field.id, { required: e.target.checked })}
        />
        Обязательное
      </label>
      <Button variant="danger" onClick={() => remove(field.id)}>
        Удалить
      </Button>
    </div>
  )
}
function DynamicField({ field }) {
  const { values, change, errors } = useForm()
  const props = {
    label: field.label + (field.required ? ' *' : ''),
    value: values[field.id],
    onChange: (e) => change(field.id, e.target.value),
    error: errors[field.id],
  }
  return field.type === 'select' ? (
    <Select options={['', 'Да', 'Нет']} {...props} />
  ) : (
    <Input type={field.type} {...props} />
  )
}
function FormPreview({ preview }) {
  const { fields, values, setErrors } = useForm()
  const [result, setResult] = useState(null)
  function submit(e) {
    e.preventDefault()
    const errors = {}
    const data = {}
    for (const f of fields) {
      const value = values[f.id].trim()
      if (f.required && !value) errors[f.id] = 'Заполните поле'
      if (value && f.type === 'email' && !validEmail(value)) errors[f.id] = 'Проверьте email'
      if (value && f.type === 'number' && !Number.isFinite(Number(value)))
        errors[f.id] = 'Введите число'
      data[f.label] = value
    }
    setErrors(errors)
    setResult(Object.keys(errors).length ? null : data)
  }
  return (
    <Card title="Предпросмотр">
      <form noValidate onSubmit={submit} onChange={() => setResult(null)}>
        {fields.map((f) => (
          <DynamicField field={f} key={f.id} />
        ))}
        {preview && <Button type="submit">Отправить</Button>}
      </form>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </Card>
  )
}
function FormBuilder() {
  const { fields, add, reset, undo, redo, canUndo, canRedo } = useForm()
  const [preview, setPreview] = useState(false)
  const names = fields.map((f) => f.label.trim())
  const valid = fields.length > 0 && names.every(Boolean) && new Set(names).size === names.length
  return (
    <>
      <FormTitle />
      <p>Составьте анкету для получателя подарка. Ответы видны только на этой странице.</p>
      {!preview && fields.map((f) => <FieldEditor field={f} key={f.id} />)}
      <div className="row">
        {!preview && (
          <>
            <Button onClick={add}>Добавить поле</Button>
            <button disabled={!canUndo} onClick={undo}>
              Отменить
            </button>
            <button disabled={!canRedo} onClick={redo}>
              Повторить
            </button>
          </>
        )}
        <Button variant="secondary" disabled={!valid} onClick={() => setPreview(!preview)}>
          {preview ? 'Редактировать' : 'Предпросмотр'}
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            reset()
            setPreview(false)
          }}
        >
          Сбросить
        </Button>
      </div>
      {fields.length > 0 && !valid && <p>Укажите разные непустые названия.</p>}
      {fields.length > 0 && <FormPreview key={String(preview)} preview={preview} />}
    </>
  )
}
export default function Builder() {
  return (
    <FormProvider>
      <FormBuilder />
    </FormProvider>
  )
}
