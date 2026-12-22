import { useCallback, useEffect, useState } from "react";
import {
    createTipoMantenimiento as createTipoMantenimientoRequest,
    getTipoMantenimientos,
    updateTipoMantenimiento as updateTipoMantenimientoRequest,
    type TipoMantenimientoApi,
    type TipoMantenimientoPayload,
} from "../services/tipoMantenimientoService";

export const useTipoMantenimientos = () => {

    const [tipoMantenimientos, setTipoMantenimientos] = useState<TipoMantenimientoApi[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<any>(null);


    const fetchTipoMantenimientos = useCallback(async () => {
                try {  
                    setLoading(true);
                    const data = await getTipoMantenimientos();
                    setTipoMantenimientos(data);
                    setError(null);
                }
                catch (err) {
                    console.error("Error al conectar con la API:", err)
                    setError(err);
                }finally {
                    setLoading(false);
                }
    }, []);

    useEffect(() => {
        fetchTipoMantenimientos();
    }, [fetchTipoMantenimientos]);

    const createTipoMantenimiento = useCallback(async (payload: TipoMantenimientoPayload) => {
        const createdTipo = await createTipoMantenimientoRequest(payload);
        setTipoMantenimientos((prev) => [...prev, createdTipo]);
        return createdTipo;
    }, []);

    const updateTipoMantenimiento = useCallback(async (id: number, payload: TipoMantenimientoPayload) => {
        const updatedTipo = await updateTipoMantenimientoRequest(id, payload);
        setTipoMantenimientos((prev) =>
            prev.map((tipo) => (tipo.id === id ? updatedTipo : tipo))
        );
        return updatedTipo;
    }, []);

    return {
        tipoMantenimientos,
        loading,
        error,
        refetch: fetchTipoMantenimientos,
        createTipoMantenimiento,
        updateTipoMantenimiento,
    };
}