'use client'

import { useEffect, useState } from 'react'
import "../../styles/dashboard-view.css"
import { AddMilkBatchForm } from '@/app/ui/Forms'

const tasks = [
  {
    batch: '0412',
    location: 'К1 · Ст.1 · П.2',
    operation: 'Переворот',
    assignee: '[ФИО]',
    status: 'Выполнено',
    statusType: 'complete',
  },
  {
    batch: '0412',
    location: 'К1 · Ст.1 · П.3',
    operation: 'Мойка солевым раствором',
    assignee: '[ФИО]',
    status: 'Выполнено',
    statusType: 'complete',
  },
  {
    batch: '0409',
    location: 'К1 · Ст.2 · П.1',
    operation: 'Обработка воском',
    assignee: '—',
    status: 'Ожидает',
    statusType: 'waiting',
  },
  {
    batch: '0405',
    location: 'К2 · Ст.1 · П.1',
    operation: 'Протирка бреви',
    assignee: '—',
    status: 'Просрочено',
    statusType: 'overdue',
  },
]

function formatDate(date) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).formatToParts(date)
    .filter(({ type }) => ['day', 'month', 'year'].includes(type))
    .map(({ value }) => value)
    .join(' ')
}



export default function View() {
  const [today, setToday] = useState('')
  const [acceptBatchOpen, setAcceptBatchOpen] = useState(false)

  useEffect(() => {
    setToday(formatDate(new Date()))
  }, [])

  return (
    <div style={{width: '100%'}}>
      {acceptBatchOpen && (
        <AddMilkBatchForm onClose={() => setAcceptBatchOpen(false)}/>
      )}
      <main className="dashboard-view__wrapper">
        <header className="dashboard-view__header">
          <div>
            <p className="dashboard-view__date">{today || '\u00a0'}</p>
            <h1 className="dashboard-view__title">Сегодня в камерах</h1>
          </div>
          <div className="dashboard-view__actions">
            <button onClick={() => {
              console.log('click')
              setAcceptBatchOpen(true)
            }} className="dashboard-view__accept-batch" type="button">Принять молоко</button>
            <button className="dashboard-view__new-cook" type="button">Новая варка</button>
          </div>
        </header>

        <section className="dashboard-view__statistics" aria-label="Сводка за сегодня">
          <article className="dashboard-view__statistic-card">
            <p className="dashboard-view__statistic-key">Задач на сегодня</p>
            <p className="dashboard-view__statistic-value">14</p>
          </article>
          <article className="dashboard-view__statistic-card">
            <p className="dashboard-view__statistic-key">Выполнено</p>
            <p className="dashboard-view__statistic-value dashboard-view__statistic-value--complete">9</p>
          </article>
          <article className="dashboard-view__statistic-card">
            <p className="dashboard-view__statistic-key">Просрочено</p>
            <p className="dashboard-view__statistic-value dashboard-view__statistic-value--overdue">2</p>
          </article>
          <article className="dashboard-view__statistic-card">
            <p className="dashboard-view__statistic-key">Партий в камерах</p>
            <p className="dashboard-view__statistic-value">12</p>
          </article>
        </section>

        <section className="dashboard-view__content">
          <div className="dashboard-view__tasks-card">
            <h2 className="dashboard-view__section-title">Задачи по стеллажам</h2>
            <div className="dashboard-view__table-scroll">
              <table className="dashboard-view__tasks-table">
                <thead>
                  <tr>
                    <th scope="col">Сыр</th>
                    <th scope="col">Место</th>
                    <th scope="col">Операция</th>
                    <th scope="col">Исполнитель</th>
                    <th scope="col">Статус</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task, index) => (
                    <tr key={`${task.batch}-${index}`}>
                      <td className="dashboard-view__batch-number">Партия<br />{task.batch}</td>
                      <td>{task.location}</td>
                      <td>{task.operation}</td>
                      <td>{task.assignee}</td>
                      <td>
                        <span className={`dashboard-view__status dashboard-view__status--${task.statusType}`}>
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="dashboard-view__passport-card">
            <p className="dashboard-view__passport-label">Паспорт партии</p>
            <h2 className="dashboard-view__passport-title">Партия 0409</h2>
            <p className="dashboard-view__passport-details">
              Молоко: RAW-20261012-01<br />
              Поставщик: [ПОСТАВЩИК]<br />
              Место: Камера 1 → Стеллаж 2 → Полка 1<br />
              Головок: [КОЛ-ВО]
            </p>
            <ul className="dashboard-view__timeline">
              <li className="dashboard-view__timeline-item dashboard-view__timeline-item--complete">
                Переворот — выполнено, [ФИО]
              </li>
              <li className="dashboard-view__timeline-item dashboard-view__timeline-item--current">
                Обработка воском — сегодня
              </li>
              <li className="dashboard-view__timeline-item dashboard-view__timeline-item--planned">
                Мойка — запланирована
              </li>
            </ul>
          </aside>
        </section>
      </main>
    </div>
    
  )
}
