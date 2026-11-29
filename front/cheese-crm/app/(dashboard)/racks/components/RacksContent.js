import { PageHeader } from "@/app/ui/PageHeader";

export function RacksContent({ loading, error, locations }) {
  return (
    <main className="dashboard-page">
      <PageHeader eyebrow="Производственные помещения" title="Камеры и стеллажи" />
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
              <h2 className="dashboard-page__card-title">Партий в камерах пока нет</h2>
              <p className="dashboard-page__eyebrow">После создания сырной партии место хранения появится в этой таблице.</p>
            </>
          )}
        </section>
      )}
    </main>
  );
}
