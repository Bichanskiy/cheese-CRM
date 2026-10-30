'use client';

import { useActionState, useEffect, useState } from "react";
import "@/app/styles/forms.css";
import { addMilkBatchAction, getSuppliersAction } from "@/actions/actions";

export function AddMilkBatchForm({ onClose }) {
    const [suppliers, setSuppliers] = useState(null);
    const [supplierError, setSupplierError] = useState("");
    const [state, formAction, isPending] = useActionState(addMilkBatchAction, {
        message: "",
        success: false
    });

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
                        <select disabled={!suppliers?.length} name="supplierId" required>
                            <option value="">Выберите поставщика</option>
                            {suppliers?.map((supplier) => (
                                <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                            ))}
                        </select>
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
