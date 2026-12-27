import { Accordion } from '../components/common/Patterns'
import { useState, useEffect } from 'react'
import { Card, SectionHeader } from '../components/common/UI'
function TestimonialCard({ authorName, authorRole, avatar, text, date }) {
  return (
    <Card>
      <div className="row">
        <img width="34" src={avatar} alt="" />
        <b>{authorName}</b>
        {authorRole}
      </div>
      <p>{text}</p>
      {date}
    </Card>
  )
}
export function About() {
  return (
    <>
      <h1>О SORA</h1>
      <div className="split">
        <img className="full" src="hero.webp" alt="Коллекция SORA" />
        <p>
          空 (сора) по-японски означает «небо». Мы собрали девять вещей для рабочего стола, от
          тонких гелевых ручек до лотка из дуба. Каждую можно выбрать отдельно или набором.
        </p>
      </div>
      <SectionHeader title="Отзывы" subtitle="Примеры для учебной витрины" />
      <TestimonialCard
        authorName="Алия"
        authorRole="Иллюстратор"
        avatar="sun.svg"
        text="У скетчбука удобная пружина. Можно рисовать в дороге, сложив его вдвое."
        date="12.12.2026"
      />
    </>
  )
}
function remaining() {
  const date = new Date()
  date.setHours(24, 0, 0, 0)
  return new Date(date - Date.now()).toISOString().slice(11, 19)
}
export function Delivery() {
  const [time, setTime] = useState(remaining)
  useEffect(() => {
    const timer = setInterval(() => setTime(remaining()), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="narrow">
      <h1>Доставка</h1>
      <h3>Самовывоз в Алматы</h3>
      <p>
        В демонстрационном магазине доступен бесплатный самовывоз. Заказ сохраняется в кабинете. Мы
        не списываем деньги и не отправляем товары.
      </p>
      <Card title="Наборы дня">
        Две штуки со скидкой 5%, три — 10%. Скидка уже в цене набора. До обновления дня · {time}
      </Card>
      <Accordion multiple>
        <Accordion.Item id="orders">
          <Accordion.Title>Где мой заказ?</Accordion.Title>
          <Accordion.Content>
            Откройте раздел «Заказы» в кабинете в том браузере, где оформляли покупку.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="gift">
          <Accordion.Title>Как подготовить подарок?</Accordion.Title>
          <Accordion.Content>
            В кабинете можно составить анкету и сохранить список задач.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  )
}
