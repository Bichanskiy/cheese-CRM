'use client';

import { useState } from 'react';
import { ModalDialog } from '@/app/ui/ModalDialog';

export function EditAffinageRuleForm({ rule, error, saving, onClose, onSubmit }) {
  const [actionName, setActionName] = useState(rule.actionName);
  const [repeat, setRepeat] = useState(String(rule.repeat));

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ actionName: actionName.trim(), repeat: Number(repeat) });
  }

  return (
    <ModalDialog onClose={onClose} title="Изменить правило аффинажа" titleId="edit-affinage-rule-title">
      <form className="form-fields" onSubmit={handleSubmit}>
        <p className="form-hint form-field--full">Тип сыра: {rule.cheeseType.name}</p>
        <label className="form-field form-field--full">
          Операция
          <input
            autoFocus
            maxLength={255}
            onChange={(event) => setActionName(event.target.value)}
            required
            value={actionName}
          />
        </label>
        <label className="form-field">
          Повторять каждые, дней
          <input min="1" onChange={(event) => setRepeat(event.target.value)} required step="1" type="number" value={repeat} />
        </label>
        {error && <p className="form-message" role="alert">{error}</p>}
        <div className="form-actions form-field--full">
          <button className="form-button form-button--secondary" disabled={saving} onClick={onClose} type="button">
            Отмена
          </button>
          <button className="form-button form-button--primary" disabled={saving || !actionName.trim()} type="submit">
            {saving ? 'Сохраняем…' : 'Сохранить'}
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
