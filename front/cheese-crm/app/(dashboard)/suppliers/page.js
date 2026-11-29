"use client";

import { useEffect, useState } from "react";
import { addSupplier, deleteSupplier, fetchSuppliers } from "@/util/requests/suppliers";
import { PageHeader } from "@/app/ui/PageHeader";
import { SupplierForm } from "./components/SupplierForm";
import { SuppliersTable } from "./components/SuppliersTable";
import '../../styles/dashboard-common.css';

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      setSuppliers(await fetchSuppliers());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Не удалось загрузить поставщиков.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const result = await fetchSuppliers();
        if (active) setSuppliers(result);
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Не удалось загрузить поставщиков.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  async function handleAdd(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setActionLoading(true);
    setError("");
    setNotice("");
    try {
      await addSupplier({ name: name.trim() });
      setName("");
      setNotice("Поставщик добавлен.");
      await load();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Не удалось добавить поставщика.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDelete(supplier) {
    setActionLoading(true);
    setError("");
    setNotice("");
    try {
      await deleteSupplier(supplier.id);
      setNotice(`Поставщик «${supplier.name}» удалён.`);
      await load();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Не удалось удалить поставщика.");
    } finally {
      setActionLoading(false);
    }
  }

  return (
    <main className="dashboard-page">
      <PageHeader eyebrow="Справочники" title="Поставщики" />
      <section className="dashboard-page__card dashboard-page__panel">
        <SupplierForm actionLoading={actionLoading} name={name} onNameChange={setName} onSubmit={handleAdd} />
        <p className="dashboard-page__result-count">Всего поставщиков: {suppliers.length}</p>
        {error && <p className="dashboard-page__state dashboard-page__state--error" role="alert">{error}</p>}
        {notice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{notice}</p>}
        {loading ? (
          <p className="dashboard-page__state">Загружаем поставщиков…</p>
        ) : !error && suppliers.length ? (
          <SuppliersTable actionLoading={actionLoading} onDelete={handleDelete} suppliers={suppliers} />
        ) : !error ? (
          <p className="dashboard-page__state">Поставщиков пока нет.</p>
        ) : null}
      </section>
    </main>
  );
}
