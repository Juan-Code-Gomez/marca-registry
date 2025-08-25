# Sistema de Registro de Marcas - Frontend

Este es el frontend del sistema de registro de marcas, desarrollado con Next.js, TypeScript, Redux Toolkit y Ant Design.

## 🚀 Tecnologías Utilizadas

- **Next.js 15** - Framework de React con App Router
- **TypeScript** - Tipado estático
- **Redux Toolkit** - Manejo de estado global
- **Ant Design** - Biblioteca de componentes UI
- **Axios** - Cliente HTTP para API calls

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── globals.css        # Estilos globales
│   └── registros-marca/   # Páginas de registros
│       ├── page.tsx       # Lista de registros
│       └── crear/         # Formulario de creación
│           └── page.tsx   
├── components/            # Componentes reutilizables
│   ├── layout/           # Componentes de layout
│   ├── providers/        # Providers de contexto
│   └── ui/              # Componentes UI básicos
├── features/             # Redux slices por feature
│   └── registros-marca/  
├── services/             # Servicios API
│   ├── api.ts           # Configuración Axios
│   └── registroMarcaService.ts
├── store/                # Configuración Redux
├── types/                # Tipos TypeScript
└── utils/                # Funciones utilitarias
```

## 🛠️ Instalación y Configuración

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   Crear archivo `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
   ```

3. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

4. **Construir para producción:**
   ```bash
   npm run build
   npm start
   ```

## 🎨 Características del Frontend

### ✅ Funcionalidades Implementadas

- **Dashboard principal** con estadísticas
- **Lista de registros** con tabla paginada
- **Formulario paso a paso** según mockups
- **Operaciones CRUD** completas
- **Estado global** con Redux Toolkit
- **Comunicación con API** Django
- **Diseño responsivo** con Ant Design
- **Tipado completo** con TypeScript
