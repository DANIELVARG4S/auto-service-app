import { useEffect, useState } from "react";
import client from "../../../api/client";

interface MantenimientoApi {
  id: number;
  usuario_id: number;
  nombre: string;
  marca: string;
  tipo_mantenimiento: string;
  fecha: string; // JSON entrega las fechas como texto
  kilometraje: number;
  descripcion: string;
  costo: number;
  tipo_mantenimiento_descripcion: string;
}

export const useMantenimientos = () => {

    const [mantenimientos, setMantenimientos] = useState<MantenimientoApi[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<any>(null);

    useEffect( () => {
            const fetchMantenimientos = async () => {
                try {
                    setLoading(true);
                    const response = await client.get<MantenimientoApi[]>("/maintenance/");
                    // console.log("Datos obtenidos de la API:", response.data);   
                    setMantenimientos(response.data);

                }catch (err) {
                    console.error("Error al conectar con la API:", err)
                    setError(err);
                }finally {
                    setLoading(false);
                }
            }
            fetchMantenimientos();
        }, []);
    return { mantenimientos, loading, error };
}