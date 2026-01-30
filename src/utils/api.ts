// Configuración de la API
export const API_BASE_URL = 'https://localhost:7251/api'; // API conectada

// Tipos de datos (solo campos que existen en la BD)
export interface Indicador {
  id: number;
  nombre: string;
  descripcion: string;
  tipo?: string;
  categoria: 'digitalizacion' | 'sostenibilidad';
  valor: number;
  unidad: string;
  fecha_creacion?: string;
  fecha_actualizacion?: string;
  activo?: boolean;
  meta?: number;
  origen_datos?: string;
  // Campos que no existen en BD - comentados temporalmente
  // fechaMedicion: string;
  // observaciones: string;
}

export interface FiltrosIndicador {
  categoria?: string;
  tipo?: string;
  busqueda?: string;
  ordenar_por?: string;
  orden?: 'asc' | 'desc';
}

// Servicios de API
export class IndicadoresAPI {
  static async obtenerIndicadores(filtros?: FiltrosIndicador): Promise<Indicador[]> {
    try {
      const params = new URLSearchParams();
      if (filtros?.categoria) params.append('categoria', filtros.categoria);
      if (filtros?.tipo) params.append('tipo', filtros.tipo);
      if (filtros?.busqueda) params.append('busqueda', filtros.busqueda);
      if (filtros?.ordenar_por) params.append('ordenar_por', filtros.ordenar_por);
      if (filtros?.orden) params.append('orden', filtros.orden);

      const url = `${API_BASE_URL}/Indicadores${params.toString() ? '?' + params.toString() : ''}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo indicadores:', error);
      // Devolver datos de ejemplo si la API no está disponible
      return this.obtenerDatosEjemplo();
    }
  }

  static async obtenerIndicadorPorId(id: number): Promise<Indicador | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/Indicadores/${id}`);
      
      if (!response.ok) {
        if (response.status === 404) return null;
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo indicador:', error);
      // Devolver datos de ejemplo
      const ejemplos = this.obtenerDatosEjemplo();
      return ejemplos.find(i => i.id === id) || null;
    }
  }

  static async crearIndicador(indicador: Omit<Indicador, 'id'>): Promise<Indicador> {
    console.log('Creando indicador:', indicador);
    console.log('API URL:', `${API_BASE_URL}/Indicadores`);
    
    try {
      const response = await fetch(`${API_BASE_URL}/Indicadores`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(indicador),
      });
      
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', errorText);
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      const result = await response.json();
      console.log('Indicador creado exitosamente:', result);
      return result;
    } catch (error) {
      console.error('Error creando indicador:', error);
      
      // Fallback: simular creación con datos de ejemplo
      console.log('Usando fallback - simulando creación local');
      const nuevoId = Math.max(...this.obtenerDatosEjemplo().map(i => i.id)) + 1;
      const nuevoIndicador: Indicador = {
        ...indicador,
        id: nuevoId,
        fecha_creacion: new Date().toISOString().split('T')[0],
        fecha_actualizacion: new Date().toISOString().split('T')[0]
      };
      
      // Simular una creación exitosa después de un breve delay
      await new Promise(resolve => setTimeout(resolve, 500));
      console.log('Indicador simulado creado:', nuevoIndicador);
      return nuevoIndicador;
    }
  }

  static async actualizarIndicador(id: number, indicador: Partial<Indicador>): Promise<Indicador> {
    try {
      const response = await fetch(`${API_BASE_URL}/Indicadores/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(indicador),
      });
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error actualizando indicador:', error);
      throw error;
    }
  }

  static async eliminarIndicador(id: number): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/Indicadores/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      return true;
    } catch (error) {
      console.error('Error eliminando indicador:', error);
      return false;
    }
  }

  static async obtenerResumen(): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/Indicadores/resumen`);
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo resumen:', error);
      return this.obtenerResumenEjemplo();
    }
  }

  // Datos de ejemplo para desarrollo/demo
  static obtenerDatosEjemplo(): Indicador[] {
    return [
      {
        id: 1,
        nombre: "Digitalización de Procesos",
        descripcion: "Porcentaje de procesos empresariales digitalizados",
        valor: 75,
        unidad: "%",
        categoria: "digitalizacion",
        fecha_creacion: "2026-01-01",
        fecha_actualizacion: "2026-01-28",
        activo: true,
        meta: 90,
        origen_datos: "Sistema de gestión empresarial"
      },
      {
        id: 2,
        nombre: "Reducción de Emisiones CO2",
        descripcion: "Reducción porcentual de emisiones de CO2 respecto al año base",
        valor: 35,
        unidad: "%",
        categoria: "sostenibilidad",
        fecha_creacion: "2026-01-01",
        fecha_actualizacion: "2026-01-28",
        activo: true,
        meta: 50,
        origen_datos: "Medidores ambientales"
      },
      {
        id: 3,
        nombre: "Adopción de Tecnologías Cloud",
        descripcion: "Servicios migrados a la nube",
        valor: 80,
        unidad: "%",
        categoria: "digitalizacion",
        fecha_creacion: "2026-01-15",
        fecha_actualizacion: "2026-01-28",
        activo: true,
        meta: 95,
        origen_datos: "Plataforma cloud"
      },
      {
        id: 4,
        nombre: "Uso de Energías Renovables",
        descripcion: "Porcentaje de energía consumida de fuentes renovables",
        valor: 60,
        unidad: "%",
        categoria: "sostenibilidad",
        fecha_creacion: "2026-01-10",
        fecha_actualizacion: "2026-01-28",
        activo: true,
        meta: 80,
        origen_datos: "Proveedor energético"
      },
      {
        id: 5,
        nombre: "Automatización de Tareas",
        descripcion: "Tareas administrativas automatizadas",
        valor: 45,
        unidad: "%",
        categoria: "digitalizacion",
        fecha_creacion: "2026-01-20",
        fecha_actualizacion: "2026-01-28",
        activo: false,
        meta: 70,
        origen_datos: "Sistema RPA"
      }
    ];
  }

  static obtenerResumenEjemplo() {
    return {
      total_indicadores: 5,
      indicadores_activos: 4,
      promedio_digitalizacion: 66.7,
      promedio_sostenibilidad: 47.5,
      metas_alcanzadas: 2,
      ultima_actualizacion: "2026-01-28"
    };
  }
}

// Utilidades de validación
export function validarIndicador(indicador: Partial<Indicador>): string[] {
  const errores: string[] = [];
  
  if (!indicador.nombre || indicador.nombre.trim().length < 3) {
    errores.push('El nombre debe tener al menos 3 caracteres');
  }
  
  if (!indicador.descripcion || indicador.descripcion.trim().length < 10) {
    errores.push('La descripción debe tener al menos 10 caracteres');
  }
  
  if (indicador.valor === undefined || indicador.valor === null || isNaN(indicador.valor)) {
    errores.push('El valor debe ser un número válido');
  }
  
  if (!indicador.unidad || indicador.unidad.trim().length === 0) {
    errores.push('La unidad es obligatoria');
  }
  
  if (!indicador.categoria || !['digitalizacion', 'sostenibilidad'].includes(indicador.categoria)) {
    errores.push('La categoría debe ser "digitalizacion" o "sostenibilidad"');
  }
  
  if (indicador.meta !== undefined && indicador.meta !== null && (isNaN(indicador.meta) || indicador.meta < 0)) {
    errores.push('La meta debe ser un número positivo');
  }
  
  return errores;
}

// Utilidades de formateo
export function formatearFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatearPorcentaje(valor: number): string {
  return `${valor.toFixed(1)}%`;
}

export function obtenerColorCategoria(categoria: string): string {
  return categoria === 'digitalizacion' ? 'info' : 'success';
}

export function obtenerIconoCategoria(categoria: string): string {
  return categoria === 'digitalizacion' ? 'bi-cpu' : 'bi-leaf';
}