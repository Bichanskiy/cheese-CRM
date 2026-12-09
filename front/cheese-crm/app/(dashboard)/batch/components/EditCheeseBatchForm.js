'use client';

import { useState } from 'react';
import { ModalDialog } from '@/app/ui/ModalDialog';

export function EditCheeseBatchForm({ batch, error, saving, onClose, onSubmit }) {
  const [weight, setWeight] = useState(String(batch.weight));
  const [location, setLocation] = useState(batch.location);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ weight: Number(weight), location: location.trim() });
  }

  return (
    <ModalDialog
      className="form-bg--wide"
      onClose={onClose}
      title={`Изменить партию №${batch.id}`}
      titleId="edit-cheese-batch-title"
    >
      <form className="form-fields" onSubmit={handleSubmit}>
        <label className="form-field">
          Вес, кг
          <input
            min="0.01"
            onChange={(event) => setWeight(event.target.value)}
            required
            step="0.01"
            type="number"
            value={weight}
          />
        </label>
        <label className="form-field">
          Место хранения
          <input
            maxLength="255"
            onChange={(event) => setLocation(event.target.value)}
            required
            value={location}
          />
        </label>
        {error && <p className="form-message" role="alert">{error}</p>}
        <div className="form-actions form-field--full">
          <button className="form-button form-button--secondary" disabled={saving} onClick={onClose} type="button">
            Отмена
          </button>
          <button
            className="form-button form-button--primary"
            disabled={saving || !location.trim()}
            type="submit"
          >
            {saving ? 'Сохраняем…' : 'Сохранить'}
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
