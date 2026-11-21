"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchCheeseBatches } from "@/util/requests/cheeseBatches";
import '../../styles/dashboard-common.css';

export default function Racks() {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");
        setBatches(await fetchCheeseBatches());
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Не удалось загрузить камеры.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const locations = useMemo(() => {
    const groups = new Map();
    batches.forEach((batch) => {
      const location = batch.location?.trim() || "Место не указано";
      const items = groups.get(location) ?? [];
      items.push(batch);
      groups.set(location, items);
    });
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b, "ru", { numeric: true }));
  }, [batches]);

  return (
    <main className="dashboard-page">
      <header className="dashboard-page__header">
        <div>
          <p className="dashboard-page__eyebrow">Производственные помещения</p>
          <h1 className="dashboard-page__title">Камеры и стеллажи</h1>
        </div>
      </header>
      {loading && <p className="dashboard-page__state">Загружаем размещение партий…</p>}
      {error && <p className="dashboard-page__state dashboard-page__state--error" role="alert">{error}</p>}
      {!loading && !error && (
        <section className="dashboard-page__card dashboard-page__placeholder">
          {locations.length ? (
            <div className="dashboard-page__table-scroll">
              <table className="dashboard-page__table">
                <thead>
                  <tr><th>Место хранения</th><th>Партии сыра</th><th>Количество партий</th></tr>
                </thead>
                <tbody>
                  {locations.map(([location, items]) => (
                    <tr key={location}>
                      <td><strong>{location}</strong></td>
                      <td>{items.map((batch) => `${batch.cheeseType.name} №${batch.id}`).join("; ")}</td>
                      <td>{items.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <>
              <h2>Партий в камерах пока нет</h2>
              <p>После создания сырной партии место хранения появится в этой таблице.</p>
            </>
          )}
        </section>
      )}
    </main>
  );
}
