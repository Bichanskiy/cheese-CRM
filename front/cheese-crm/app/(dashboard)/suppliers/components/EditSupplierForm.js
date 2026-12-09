'use client';

import { useState } from 'react';
import { ModalDialog } from '@/app/ui/ModalDialog';

export function EditSupplierForm({ supplier, error, saving, onClose, onSubmit }) {
  const [name, setName] = useState(supplier.name);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(name.trim());
  }

  return (
    <ModalDialog onClose={onClose} title="Изменить поставщика" titleId="edit-supplier-title">
      <form className="form-fields" onSubmit={handleSubmit}>
        <label className="form-field form-field--full">
          Название
          <input
            autoFocus
            maxLength={255}
            onChange={(event) => setName(event.target.value)}
            required
            value={name}
          />
        </label>
        {error && <p className="form-message" role="alert">{error}</p>}
        <div className="form-actions form-field--full">
          <button className="form-button form-button--secondary" disabled={saving} onClick={onClose} type="button">
            Отмена
          </button>
          <button className="form-button form-button--primary" disabled={saving || !name.trim()} type="submit">
            {saving ? 'Сохраняем…' : 'Сохранить'}
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
