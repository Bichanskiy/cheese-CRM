'use client';

import { useActionState, useEffect, useState } from "react";
import { useAuth } from "@/app/auth";
import {
    addMilkBatchAction,
    getSuppliersAction
} from "@/actions/actions";
import { ModalDialog } from "@/app/ui/ModalDialog";
import { SearchSelect } from "@/app/ui/SearchSelect";

export function AddMilkBatchForm({ onClose, onSuccess }) {
    const { token } = useAuth();
    const [suppliers, setSuppliers] = useState(null);
    const [supplierError, setSupplierError] = useState("");
    const [selectedSupplierId, setSelectedSupplierId] = useState("");
    const [state, formAction, isPending] = useActionState(addMilkBatchAction.bind(null, token), {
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

        getSuppliersAction(token)
            .then(setSuppliers)
            .catch((error) => {
                setSupplierError(error instanceof Error ? error.message : "Не удалось загрузить поставщиков.");
                setSuppliers([]);
            });
        return undefined;
    }, [token]);

    return (
        <ModalDialog onClose={onClose} title="Новая партия молока" titleId="milk-batch-form-title">
            <form action={formAction} className="form-fields">
                <label className="form-field form-field--full">
                    Поставщик
                    <SearchSelect
                        options={suppliers?.map((s) => ({ id: s.id, name: s.name })) || []}
                        value={selectedSupplierId}
                        onChange={(val) => setSelectedSupplierId(val)}
                        placeholder="Выберите поставщика..."
                        name="supplierId"
                        required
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
        </ModalDialog>
    );
}
