# 🌱 EcoData Solutions - Frontend

## Descripción del Proyecto

**EcoData Solutions S.L.** presenta su aplicación web cliente para la gestión de indicadores de **Digitalización y Sostenibilidad**. Esta aplicación frontend consume una API REST centralizada y ofrece una interfaz moderna, responsive y fácil de usar para la consulta, gestión y análisis de indicadores empresariales.

### 🎯 Objetivo

Facilitar la transformación digital sostenible mediante una plataforma que permite a las empresas:
- ✅ Gestionar indicadores de digitalización y sostenibilidad
- ✅ Visualizar datos de forma clara e intuitiva  
- ✅ Realizar análisis y seguimiento de metas
- ✅ Tomar decisiones informadas basadas en datos

## 🚀 Características Principales

### 📊 Gestión de Indicadores
- **Consulta avanzada** con filtros múltiples (categoría, estado, búsqueda, ordenación)
- **Creación de indicadores** con validación en tiempo real
- **Edición completa** con seguimiento de cambios
- **Eliminación segura** con confirmación
- **Vista detallada** en modal con análisis de rendimiento

### 🎨 Interfaz de Usuario
- **Diseño responsive** compatible con móviles, tablets y escritorio
- **Navegación intuitiva** con breadcrumbs y estados activos
- **Animaciones fluidas** para mejorar la experiencia
- **Tema coherente** con colores corporativos
- **Feedback visual** para todas las acciones del usuario

### 🖼️ Galería Multimedia
- **Imágenes categorizadas** por digitalización, sostenibilidad y tecnología
- **Filtros interactivos** para explorar por categorías
- **Vista modal ampliada** con descripciones detalladas
- **Diseño responsive** adaptado a todos los dispositivos

### 📈 Análisis y Visualización
- **Estadísticas en tiempo real** en la página principal
- **Indicadores de progreso** visual hacia las metas
- **Clasificación automática** del rendimiento
- **Resumen ejecutivo** con métricas clave

## 🛠️ Tecnologías Utilizadas

### Frontend Framework
- **[Astro](https://astro.build/)** - Framework web moderno para sitios rápidos
- **[React](https://react.dev/)** - Componentes interactivos
- **TypeScript** - Tipado estático para mayor robustez

### UI/UX
- **[Bootstrap 5](https://getbootstrap.com/)** - Framework CSS responsive
- **[Bootstrap Icons](https://icons.getbootstrap.com/)** - Iconografía consistente
- **CSS3** con variables personalizadas y animaciones

### API Integration
- **Fetch API** nativa para comunicación con el backend
- **Manejo de errores** robusto con fallbacks
- **Datos de ejemplo** para desarrollo/demo

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── indicadores/     # Componentes específicos de indicadores
│   │   ├── ListaIndicadores.tsx
│   │   ├── FormularioIndicador.tsx
│   │   ├── FormularioEdicionIndicador.tsx
│   │   ├── ModalDetallesIndicador.tsx
│   │   └── GestorIndicadores.tsx
│   └── ui/              # Componentes de interfaz general
├── layouts/             # Layouts de página
│   └── Layout.astro     # Layout principal con navegación
├── pages/               # Páginas de la aplicación
│   ├── index.astro      # Página principal
│   ├── galeria.astro    # Galería de imágenes
│   ├── 404.astro        # Página de error personalizada
│   └── indicadores/     # Páginas de gestión de indicadores
│       ├── index.astro
│       ├── nuevo.astro
│       └── editar/[id].astro
├── styles/              # Estilos globales
│   └── global.css       # CSS personalizado con variables
└── utils/               # Utilidades y servicios
    └── api.ts           # Servicios de API y tipos
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- **Node.js** (versión 18 o superior)
- **npm** o **pnpm** para gestión de paquetes

### Pasos de Instalación

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Configurar la API** (opcional)
   - Editar `src/utils/api.ts`
   - Cambiar `API_BASE_URL` por la URL de tu API REST

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Acceder a la aplicación**
   - Abrir [http://localhost:4321](http://localhost:4321)

### Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Preview de la build de producción
```

## 🌐 API Integration

### Configuración de la API

La aplicación está diseñada para consumir una API REST con los siguientes endpoints:

```typescript
GET    /api/indicadores          # Obtener lista de indicadores
GET    /api/indicadores/:id      # Obtener indicador específico
POST   /api/indicadores          # Crear nuevo indicador
PUT    /api/indicadores/:id      # Actualizar indicador
DELETE /api/indicadores/:id      # Eliminar indicador
GET    /api/indicadores/resumen  # Obtener resumen estadístico
```

### Estructura de Datos

```typescript
interface Indicador {
  id: number;
  nombre: string;
  descripcion: string;
  valor: number;
  unidad: string;
  categoria: 'digitalizacion' | 'sostenibilidad';
  fecha_creacion: string;
  fecha_actualizacion: string;
  activo: boolean;
  meta: number;
  origen_datos: string;
}
```

### Modo Demo

Si la API no está disponible, la aplicación funciona con **datos de ejemplo** predefinidos que incluyen:
- ✅ 5 indicadores de muestra
- ✅ Datos de digitalización y sostenibilidad
- ✅ Funcionalidad completa (excepto persistencia)

## 📱 Características Responsive

### Breakpoints
- **📱 Móvil** (<576px): Diseño en columna única
- **📱 Tablet** (576px-768px): Adaptación de formularios y filtros  
- **💻 Desktop** (768px+): Layout completo con sidebar y grid

### Adaptaciones Móviles
- Navegación colapsable con hamburger menu
- Formularios apilados verticalmente
- Filtros en acordeón
- Modales de pantalla completa
- Botones y texto optimizados para touch

## 🎨 Guía de Estilos

### Colores Corporativos
- **Primario**: `#28a745` (Verde EcoData)
- **Éxito**: `#20c997` (Sostenibilidad)
- **Info**: `#17a2b8` (Digitalización)  
- **Advertencia**: `#ffc107` (Tecnología)

### Tipografía
- **Fuente principal**: Segoe UI, Tahoma, Geneva, Verdana
- **Títulos**: Font-weight 700, tamaños escalados
- **Texto**: Line-height 1.6 para legibilidad

### Componentes
- **Cards**: Border-radius 0.75rem, sombras suaves
- **Botones**: Estilos personalizados con hover effects
- **Formularios**: Validación visual y estados de focus
- **Modales**: Diseño centrado con animaciones

## 📊 Funcionalidades Implementadas

### ✅ Página Principal
- Hero section con información de la empresa
- Estadísticas destacadas
- Descripción del proyecto y contexto
- Enlaces de navegación principales

### ✅ Gestión de Indicadores
- Lista con filtros avanzados (categoría, estado, búsqueda, ordenación)
- Formulario de creación con validación
- Formulario de edición con seguimiento de cambios
- Modal de detalles con análisis completo
- Eliminación con confirmación

### ✅ Galería de Imágenes
- Imágenes categorizadas por temática
- Filtros interactivos
- Vista modal ampliada
- Diseño responsive

### ✅ UI/UX
- Diseño responsive completo
- Navegación intuitiva con breadcrumbs
- Estados de carga y error
- Animaciones suaves
- Página 404 personalizada

## 🚀 Uso de la Aplicación

### Navegación Principal
- **Inicio**: Página descriptiva con información de la empresa
- **Indicadores**: Gestión completa de indicadores
- **Nuevo Indicador**: Formulario de creación
- **Galería**: Imágenes relacionadas con digitalización y sostenibilidad

### Funcionalidades Principales

1. **Consultar Indicadores**
   - Acceder desde el menú "Indicadores"
   - Aplicar filtros por categoría, estado o búsqueda
   - Ordenar por nombre, valor, categoría o fecha
   - Ver detalles completos en modal

2. **Crear Indicador**
   - Usar el botón "Nuevo Indicador" 
   - Completar el formulario con validación
   - Vista previa en tiempo real
   - Confirmación de creación

3. **Editar Indicador**
   - Seleccionar "Editar" desde la lista
   - Modificar datos con seguimiento de cambios
   - Deshacer cambios si es necesario
   - Guardar con confirmación

4. **Explorar Galería**
   - Navegar a "Galería"
   - Filtrar por categorías (todas, digitalización, sostenibilidad, tecnología)
   - Ver imágenes ampliadas con descripciones

## 🧪 Datos de Ejemplo

La aplicación incluye 5 indicadores de ejemplo:
- **Digitalización de Procesos** (75%)
- **Reducción de Emisiones CO2** (35%)
- **Adopción de Tecnologías Cloud** (80%)
- **Uso de Energías Renovables** (60%)
- **Automatización de Tareas** (45%)

## 📞 Información del Proyecto

- **Empresa**: EcoData Solutions S.L.
- **Proyecto**: DWES + Digitalización + Sostenibilidad
- **Framework**: Astro + React + TypeScript
- **UI**: Bootstrap 5 + CSS personalizado
- **Estado**: ✅ Completado y funcional

---

*Desarrollado con 💚 para un futuro más sostenible y digital*