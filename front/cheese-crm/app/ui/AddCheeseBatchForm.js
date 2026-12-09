'use client';

import { useActionState, useEffect, useState } from "react";
import { useAuth } from "@/app/auth";
import {
    addCheeseBatchAction,
    getCheeseBatchOptionsAction
} from "@/actions/actions";
import { ModalDialog } from "@/app/ui/ModalDialog";
import { SearchSelect } from "@/app/ui/SearchSelect";

export function AddCheeseBatchForm({ onClose, onSuccess }) {
    const { token } = useAuth();
    const [options, setOptions] = useState(null);
    const [loadError, setLoadError] = useState("");
    const [selectedMilkBatchId, setSelectedMilkBatchId] = useState("");
    const [selectedCheeseTypeId, setSelectedCheeseTypeId] = useState("");
    const [state, formAction, isPending] = useActionState(addCheeseBatchAction.bind(null, token), {
        message: "",
        success: false
    });

    useEffect(() => {
        if (state.success) {
            onSuccess?.();
            onClose();
        }
    }, [state.success, onSuccess, onClose]);

    useEffect(() => {
        if (!token) return undefined;

        getCheeseBatchOptionsAction(token)
            .then(setOptions)
            .catch((error) => {
                setLoadError(error instanceof Error ? error.message : "Не удалось загрузить данные.");
            });
        return undefined;
    }, [token]);

    return (
        <ModalDialog onClose={onClose} title="Новая варка" titleId="cheese-batch-form-title">
            <form action={formAction} className="form-fields">
                <label className="form-field form-field--full">
                    Партия молока
                    <SearchSelect
                        options={options?.milkBatches.map((b) => ({ id: b.id, name: `Партия #${b.id} — ${b.volume} л` })) || []}
                        value={selectedMilkBatchId}
                        onChange={(val) => setSelectedMilkBatchId(val)}
                        placeholder="Выберите партию молока..."
                        name="milkBatchId"
                        required
                    />
                </label>

                <label className="form-field form-field--full">
                    Тип сыра
                    <SearchSelect
                        options={options?.cheeseTypes.map((t) => ({ id: t.id, name: t.name })) || []}
                        value={selectedCheeseTypeId}
                        onChange={(val) => setSelectedCheeseTypeId(val)}
                        placeholder="Выберите тип сыра..."
                        name="cheeseTypeId"
                        required
                    />
                </label>

                <label className="form-field">
                    Вес, кг
                    <input min="0" name="weight" required step="0.01" type="number" />
                </label>
                <label className="form-field">
                    Место хранения
                    <input
                        maxLength="255"
                        name="location"
                        required
                    />
                </label>

                {loadError && <p className="form-message">{loadError}</p>}
                {!loadError && options && !options.milkBatches.length && (
                    <p className="form-message">Сначала зарегистрируйте партию молока.</p>
                )}
                {!loadError && options && !options.cheeseTypes.length && (
                    <p className="form-message">Сначала добавьте тип сыра.</p>
                )}
                <p className="form-hint form-field--full">
                    Дата варки устанавливается сервером автоматически.
                </p>
                {state.message && (
                    <p className={state.success ? "form-message form-message--success" : "form-message"}>
                        {state.message}
                    </p>
                )}
                <div className="form-actions form-field--full">
                    <button className="form-button form-button--secondary" onClick={onClose} type="button">
                        Закрыть
                    </button>
                    <button
                        className="form-button form-button--primary"
                        disabled={isPending || !options?.milkBatches.length || !options?.cheeseTypes.length}
                        type="submit"
                    >
                        {isPending ? "Сохраняем..." : "Сохранить"}
                    </button>
                </div>
            </form>
        </ModalDialog>
    );
}
