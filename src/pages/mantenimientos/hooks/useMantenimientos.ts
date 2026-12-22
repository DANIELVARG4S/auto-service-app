import { useCallback, useEffect, useState } from "react";
import {
    createMantenimiento as createMantenimientoRequest,
    getMantenimientos,
    updateMantenimiento as updateMantenimientoRequest,
    type CreateMantenimientoPayload,
    type MantenimientoApi,
    type UpdateMantenimientoPayload,
} from "../services/mantenimientoService";

export const useMantenimientos = () => {

    const [mantenimientos, setMantenimientos] = useState<MantenimientoApi[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<any>(null);

    useEffect( () => {
            const fetchMantenimientos = async () => {
                try {
                    setLoading(true);
                    const data = await getMantenimientos();
                    setMantenimientos(data);

                }catch (err) {
                    console.error("Error al conectar con la API:", err)
                    setError(err);
                }finally {
                    setLoading(false);
                }
            }
            fetchMantenimientos();
        }, []);

    const addMantenimiento = useCallback(async (payload: CreateMantenimientoPayload) => {
        const createdMantenimiento = await createMantenimientoRequest(payload);
        setMantenimientos((prev) => [createdMantenimiento, ...prev]);
        return createdMantenimiento;
    }, []);

    const editMantenimiento = useCallback(async (id: number, payload: UpdateMantenimientoPayload) => {
        const updatedMantenimiento = await updateMantenimientoRequest(id, payload);
        setMantenimientos((prev) =>
            prev.map((mantenimiento) =>
                mantenimiento.id === id
                    ? { ...mantenimiento, ...updatedMantenimiento }
                    : mantenimiento
            )
        );
        return updatedMantenimiento;
    }, []);

    return { mantenimientos, loading, error, addMantenimiento, editMantenimiento };
}