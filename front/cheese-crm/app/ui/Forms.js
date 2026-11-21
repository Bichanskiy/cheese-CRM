'use client';

import { useActionState, useEffect, useState } from "react";
import "@/app/styles/forms.css";
import {
    addCheeseBatchAction,
    addMilkBatchAction,
    getCheeseBatchOptionsAction,
    getSuppliersAction
} from "@/actions/actions";
import { SearchSelect } from "@/app/ui/SearchSelect";

export function AddMilkBatchForm({ onClose, onSuccess }) {
    const [suppliers, setSuppliers] = useState(null);
    const [supplierError, setSupplierError] = useState("");
    const [selectedSupplierId, setSelectedSupplierId] = useState("");
    const [state, formAction, isPending] = useActionState(addMilkBatchAction, {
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
        getSuppliersAction()
            .then(setSuppliers)
            .catch((error) => {
                setSupplierError(error instanceof Error ? error.message : "Не удалось загрузить поставщиков.");
                setSuppliers([]);
            });
    }, []);

    return (
        <div className="form-surrounding" onClick={onClose}>
            <section
                aria-labelledby="milk-batch-form-title"
                aria-modal="true"
                className="form-bg"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
            >
                <h2 id="milk-batch-form-title">Новая партия молока</h2>
                <form action={formAction} className="form-fields">
                    <label className="form-field form-field--full">
                        Поставщик
                        <SearchSelect
                            options={suppliers?.map((s) => ({ id: s.id, name: s.name })) || []}
                            value={selectedSupplierId}
                            onChange={(val) => setSelectedSupplierId(val)}
                            placeholder="Выберите поставщика..."
                            name="supplierId"
                        />
                        {supplierError && <span role="alert">{supplierError}</span>}
                    </label>

                    <label className="form-field">
                        Объём, л
                        <input min="0.01" name="volume" required step="0.01" type="number" />
                    </label>
                    <label className="form-field">
                        Температура, °C
                        <input name="temperature" step="0.1" type="number" />
                    </label>
                    <label className="form-field">
                        Жирность, %
                        <input max="100" min="0" name="fatPercentage" step="0.01" type="number" />
                    </label>
                    <label className="form-field">
                        Белок, %
                        <input max="100" min="0" name="proteinPercentage" step="0.01" type="number" />
                    </label>
                    <label className="form-field">
                        Кислотность, pH
                        <input min="0" name="acidity" step="0.01" type="number" />
                    </label>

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
                            disabled={isPending || !suppliers?.length}
                            type="submit"
                        >
                            {isPending ? "Сохраняем..." : "Сохранить"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export function AddCheeseBatchForm({ onClose, onSuccess }) {
    const [options, setOptions] = useState(null);
    const [loadError, setLoadError] = useState("");
    const [selectedMilkBatchId, setSelectedMilkBatchId] = useState("");
    const [selectedCheeseTypeId, setSelectedCheeseTypeId] = useState("");
    const [state, formAction, isPending] = useActionState(addCheeseBatchAction, {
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
        getCheeseBatchOptionsAction()
            .then(setOptions)
            .catch((error) => {
                setLoadError(error instanceof Error ? error.message : "Не удалось загрузить данные.");
            });
    }, []);

    return (
        <div className="form-surrounding" onClick={onClose}>
            <section
                aria-labelledby="cheese-batch-form-title"
                aria-modal="true"
                className="form-bg"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
            >
                <h2 id="cheese-batch-form-title">Новая варка</h2>
                <form action={formAction} className="form-fields">
                    <label className="form-field form-field--full">
                        Партия молока
                        <SearchSelect
                            options={options?.milkBatches.map((b) => ({ id: b.id, name: `Партия #${b.id} — ${b.volume} л` })) || []}
                            value={selectedMilkBatchId}
                            onChange={(val) => setSelectedMilkBatchId(val)}
                            placeholder="Выберите партию молока..."
                            name="milkBatchId"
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
                        />
                    </label>

                    <label className="form-field">
                        Вес, кг
                        <input min="0" name="weight" required step="0.01" type="number" />
                    </label>
                    <label className="form-field">
                        Место хранения
                        <input maxLength="255" name="location" required />
                    </label>

                    {loadError && <p className="form-message">{loadError}</p>}
                    {!loadError && options && !options.milkBatches.length && (
                        <p className="form-message">Сначала зарегистрируйте партию молока.</p>
                    )}
                    {!loadError && options && !options.cheeseTypes.length && (
                        <p className="form-message">Сначала добавьте тип сыра.</p>
                    )}
                    {state.message && (
                        <p className={state.success ? "form-message form-message--success" : "form-message"}>
                            {state.message}
                        </p>
                    )}
                    <p className="form-hint form-field--full">
                        Дата варки ставится автоматически.
                    </p>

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
            </section>
        </div>
    );
}
