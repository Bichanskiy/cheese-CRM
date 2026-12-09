'use client';

import { useState } from 'react';
import { ModalDialog } from '@/app/ui/ModalDialog';
import { SearchSelect } from '@/app/ui/SearchSelect';
import { DatePickerInput } from '@/app/ui/DatePickerInput';

function nullableNumber(value) {
  return value === '' ? null : Number(value);
}

export function EditMilkBatchForm({ batch, suppliers, error, saving, onClose, onSubmit }) {
  const [supplierId, setSupplierId] = useState(String(batch.supplier.id));
  const [acceptanceDate, setAcceptanceDate] = useState(batch.acceptanceDate.slice(0, 16));
  const [volume, setVolume] = useState(String(batch.volume));
  const [temperature, setTemperature] = useState(batch.temperature === null ? '' : String(batch.temperature));
  const [fatPercentage, setFatPercentage] = useState(batch.fatPercentage === null ? '' : String(batch.fatPercentage));
  const [proteinPercentage, setProteinPercentage] = useState(batch.proteinPercentage === null ? '' : String(batch.proteinPercentage));
  const [acidity, setAcidity] = useState(batch.acidity === null ? '' : String(batch.acidity));

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      supplierId: Number(supplierId),
      acceptanceDate: acceptanceDate.length === 16 ? `${acceptanceDate}:00` : acceptanceDate,
      volume: Number(volume),
      temperature: nullableNumber(temperature),
      fatPercentage: nullableNumber(fatPercentage),
      proteinPercentage: nullableNumber(proteinPercentage),
      acidity: nullableNumber(acidity),
    });
  }

  return (
    <ModalDialog onClose={onClose} title={`Изменить партию молока №${batch.id}`} titleId="edit-milk-batch-title">
      <form className="form-fields" onSubmit={handleSubmit}>
        <label className="form-field form-field--full">
          Поставщик
          <SearchSelect
            name="supplierId"
            onChange={setSupplierId}
            options={suppliers.map((supplier) => ({ id: supplier.id, name: supplier.name }))}
            required
            value={supplierId}
          />
        </label>
        <label className="form-field form-field--full">
          Дата и время приёмки
          <DatePickerInput
            onChange={(event) => setAcceptanceDate(event.target.value)}
            required
            type="datetime-local"
            value={acceptanceDate}
          />
        </label>
        <label className="form-field">
          Объём, л
          <input min="0.01" onChange={(event) => setVolume(event.target.value)} required step="0.01" type="number" value={volume} />
        </label>
        <label className="form-field">
          Температура, °C
          <input onChange={(event) => setTemperature(event.target.value)} step="0.1" type="number" value={temperature} />
        </label>
        <label className="form-field">
          Жирность, %
          <input max="100" min="0" onChange={(event) => setFatPercentage(event.target.value)} step="0.01" type="number" value={fatPercentage} />
        </label>
        <label className="form-field">
          Белок, %
          <input max="100" min="0" onChange={(event) => setProteinPercentage(event.target.value)} step="0.01" type="number" value={proteinPercentage} />
        </label>
        <label className="form-field">
          Кислотность, pH
          <input min="0" onChange={(event) => setAcidity(event.target.value)} step="0.01" type="number" value={acidity} />
        </label>
        {error && <p className="form-message" role="alert">{error}</p>}
        <div className="form-actions form-field--full">
          <button className="form-button form-button--secondary" disabled={saving} onClick={onClose} type="button">
            Отмена
          </button>
          <button className="form-button form-button--primary" disabled={saving || !supplierId || !acceptanceDate} type="submit">
            {saving ? 'Сохраняем…' : 'Сохранить'}
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
