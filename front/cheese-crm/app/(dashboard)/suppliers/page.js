"use client";

import { useEffect, useState } from "react";
import { addSupplier, deleteSupplier, fetchSuppliers, updateSupplier } from "@/util/requests/suppliers";
import { PageHeader } from "@/app/ui/PageHeader";
import { SupplierForm } from "./components/SupplierForm";
import { SuppliersTable } from "./components/SuppliersTable";
import { EditSupplierForm } from "./components/EditSupplierForm";
import '../../styles/dashboard-common.css';

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [editError, setEditError] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  async function load() {
    try {
      setLoading(true);
      setLoadError("");
      setSuppliers(await fetchSuppliers());
    } catch (loadError) {
      setLoadError(loadError instanceof Error ? loadError.message : "Не удалось загрузить поставщиков.");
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
          setLoadError(loadError instanceof Error ? loadError.message : "Не удалось загрузить поставщиков.");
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
    setActionError("");
    setNotice("");
    try {
      await addSupplier({ name: name.trim() });
      setName("");
      setNotice("Поставщик добавлен.");
      await load();
    } catch (actionError) {
      setActionError(actionError instanceof Error ? actionError.message : "Не удалось добавить поставщика.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDelete(supplier) {
    setActionLoading(true);
    setActionError("");
    setNotice("");
    try {
      await deleteSupplier(supplier.id);
      setNotice(`Поставщик «${supplier.name}» удалён.`);
      await load();
    } catch (actionError) {
      setActionError(actionError instanceof Error ? actionError.message : "Не удалось удалить поставщика.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleUpdate(supplier, nextName) {
    setSavingEdit(true);
    setEditError("");
    try {
      const updatedSupplier = await updateSupplier(supplier.id, { name: nextName });
      setSuppliers((current) => current.map((item) => (
        item.id === supplier.id ? updatedSupplier : item
      )));
      setNotice(`Поставщик «${updatedSupplier.name}» изменён.`);
      setEditingSupplier(null);
    } catch (updateError) {
      setEditError(updateError instanceof Error ? updateError.message : "Не удалось изменить поставщика.");
    } finally {
      setSavingEdit(false);
    }
  }

  return (
    <main className="dashboard-page">
      {editingSupplier && (
        <EditSupplierForm
          error={editError}
          onClose={() => setEditingSupplier(null)}
          onSubmit={(name) => handleUpdate(editingSupplier, name)}
          saving={savingEdit}
          supplier={editingSupplier}
        />
      )}
      <PageHeader eyebrow="Справочники" title="Поставщики" />
      <section className="dashboard-page__card dashboard-page__panel">
        <SupplierForm actionLoading={actionLoading} name={name} onNameChange={setName} onSubmit={handleAdd} />
        <p className="dashboard-page__result-count">Всего поставщиков: {suppliers.length}</p>
        {loadError && <p className="dashboard-page__state dashboard-page__state--error" role="alert">{loadError}</p>}
        {actionError && <p className="dashboard-page__state dashboard-page__state--error" role="alert">{actionError}</p>}
        {notice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{notice}</p>}
        {loading && suppliers.length === 0 ? (
          <p className="dashboard-page__state">Загружаем поставщиков…</p>
        ) : suppliers.length > 0 ? (
          <SuppliersTable
            actionLoading={actionLoading || savingEdit}
            onDelete={handleDelete}
            onEdit={(supplier) => {
              setEditError("");
              setEditingSupplier(supplier);
            }}
            suppliers={suppliers}
          />
        ) : !loading && !loadError ? (
          <p className="dashboard-page__state">Поставщиков пока нет.</p>
        ) : null}
      </section>
    </main>
  );
}
