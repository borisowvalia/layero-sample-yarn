import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Layero sample — Yarn + React + Vite</h1>
          <p className="subtitle">
            Зависимости ставятся через <strong>Yarn</strong> (есть{' '}
            <code>yarn.lock</code>). Сборка — <code>yarn build</code>, артефакты
            в <code>dist/</code>.
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Локальный счётчик: {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section className="demo-body" aria-labelledby="demo-heading">
        <h2 id="demo-heading">Как это связано с Layero</h2>
        <p className="lead">
          Layero определяет менеджер пакетов по lockfile: при наличии{' '}
          <code>yarn.lock</code> билдер выполнит <code>yarn install</code> и{' '}
          <code>yarn build</code> (или вашу команду в настройках проекта). Этот
          репозиторий — тот же Vite+React, что и npm-версия, но на Yarn Classic.
        </p>
        <ol className="pipeline">
          <li>
            <strong>Push в GitHub</strong> — webhook, старт билда.
          </li>
          <li>
            <strong>Установка</strong> —{' '}
            <code>yarn install --frozen-lockfile</code>, затем{' '}
            <code>yarn build</code>.
          </li>
          <li>
            <strong>Выдача</strong> — статика из <code>dist/</code> на CDN.
          </li>
        </ol>

        <div className="feature-grid">
          <article className="card">
            <h3 className="card-title">Lockfile</h3>
            <p>
              <code>yarn.lock</code> фиксирует дерево зависимостей — повторяемые
              сборки на Layero.
            </p>
          </article>
          <article className="card">
            <h3 className="card-title">Те же env</h3>
            <p>
              Переменные для Vite задаются как обычно; в UI Layero можно прописать
              значения для шага сборки.
            </p>
          </article>
          <article className="card">
            <h3 className="card-title">npm не нужен</h3>
            <p>
              В корне нет <code>package-lock.json</code> — приоритет у Yarn,
              чтобы не смешивать менеджеры.
            </p>
          </article>
        </div>

        <p className="build-hint">
          Локально: <code>yarn install</code> → <code>yarn build</code> →{' '}
          <code>dist/</code>.
        </p>
      </section>

      <footer className="site-footer">
        Layero · тестовый сайт · Yarn + React + Vite
      </footer>
    </>
  )
}

export default App
