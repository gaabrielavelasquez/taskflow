# TaskFlow

Gestor personal de tareas con zonas de tiempo. Mobile-first, minimalista.

## Setup

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Creá un proyecto nuevo en [supabase.com](https://supabase.com)
2. Andá a **SQL Editor** y corré el contenido de `supabase/schema.sql`
3. En **Authentication → Settings**, configurá:
   - **Site URL**: `http://localhost:3000` (dev) / tu URL de Vercel (prod)
   - **Redirect URLs**: `http://localhost:3000/auth/callback` y `https://tu-app.vercel.app/auth/callback`
   - **Enable Email** provider: activado
   - **Confirm email**: desactivado (para que el magic link funcione directo)

### 3. Variables de entorno

```bash
cp .env.local.example .env.local
```

Completá con tus credenciales de Supabase (Settings → API):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 4. Correr en desarrollo

```bash
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

---

## Deploy en Vercel

1. Push del repo a GitHub
2. Importar en Vercel
3. Agregar las env vars en Vercel Settings
4. Deploy automático

---

## Stack

- **Next.js 15** (App Router)
- **Supabase** (PostgreSQL + Auth)
- **Tailwind CSS v3**
- **TypeScript**
