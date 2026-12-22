import { useCallback, useEffect, useState } from "react";
import client from "../../../api/client";

interface TipoMantenimientoApi {
  id: number;
  nombre: string;
  descripcion: string;
  estatus: number;
}

export const useTipoMantenimientos = () => {

    const [tipoMantenimientos, setTipoMantenimientos] = useState<TipoMantenimientoApi[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<any>(null);


    const fetchTipoMantenimientos = useCallback(async () => {
                try {  
                    setLoading(true);
                    const response = await client.get<TipoMantenimientoApi[]>("/maintenance-types/");
                    setTipoMantenimientos(response.data);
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

    const createTipoMantenimiento = useCallback(async (payload: Omit<TipoMantenimientoApi, "id">) => {
        const response = await client.post<TipoMantenimientoApi>("/maintenance-types/", payload);
        setTipoMantenimientos((prev) => [...prev, response.data]);
        return response.data;
    }, []);

    const updateTipoMantenimiento = useCallback(async (id: number, payload: Omit<TipoMantenimientoApi, "id">) => {
        const response = await client.patch<TipoMantenimientoApi>(`/maintenance-types/${id}`, payload);
        setTipoMantenimientos((prev) =>
            prev.map((tipo) => (tipo.id === id ? response.data : tipo))
        );
        return response.data;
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