# Navegació i arquitectura

Aplicació: **MovieBox** · Branca: `ra4-navegacio`

## Mapa de rutes

| Ruta | Component | Càrrega | Protecció | Paràmetres |
|---|---|---|---|---|
| `/` | redirecció a `/pellicules` | - | - | - |
| `/pellicules` | `CatalegPage` | `loadComponent` | pública | `?terme=&categoria=` |
| `/pellicules/:id` | `DetallPage` | `loadComponent` | pública | `:id`, `?tab=descripcio\|dades` |
| `/login` | `LoginPage` | `loadComponent` | pública | `?returnUrl=` |
| `/admin` → `/admin/nova` | `ADMIN_ROUTES` / `AdminPage` | `loadChildren` | `authGuard` | - |
| `/estadistiques` | `EstadistiquesPage` | `loadComponent` | pública | - |
| `**` | redirecció a `/pellicules` | - | - | - |

El mapa es troba a `src/app/app.routes.ts`. Cada ruta defineix `data.breadcrumb`, que alimenta el fil d'Ariadna del component arrel (`src/app/app.component.ts`).

## Ruta protegida i credencials

- Ruta protegida: `/admin/nova` (formulari d'alta de pel·lícules)
- Guard: `src/app/guards/auth.guard.ts` (`CanActivateFn`, redirigeix a `/login?returnUrl=`)
- Servei: `src/app/services/auth.service.ts` (signal + `localStorage`)
- Credencials simulades: qualsevol nom de 3+ caràcters, contrasenya `ioc2026`

## Mapa de carpetes

```text
src/app/
├── app.component.ts / .html / .scss   # Shell: capçalera, navegació, fil d'Ariadna, router-outlet
├── app.config.ts                      # provideRouter(routes, withPreloading(PreloadAllModules))
├── app.routes.ts                      # Mapa de rutes principal
├── pages/                             # Una carpeta per pantalla amb URL pròpia
│   ├── cataleg-page/                  # /pellicules (cerca conservada a la URL)
│   ├── detall-page/                   # /pellicules/:id (pestanyes amb ?tab=)
│   ├── login-page/                    # /login (returnUrl)
│   └── estadistiques-page/            # /estadistiques (resum amb @defer)
├── features/
│   └── admin/                         # Secció lazy protegida
│       ├── admin.routes.ts            # ADMIN_ROUTES
│       └── admin-page/                # /admin/nova (formulari d'alta)
├── components/                        # Peces reutilitzables sense URL pròpia
│   ├── barra-filtres/
│   ├── formulari-movie/
│   ├── llista-movie/                  # Llista virtualitzada amb CDK (OnPush)
│   ├── targeta-movie/                 # OnPush
│   ├── etiqueta-movie/                # OnPush
│   └── estadistiques-movie/           # Resum diferit amb @defer (OnPush)
├── services/
│   ├── movie.service.ts               # API REST (inclou obtenirPerId)
│   └── auth.service.ts                # Estat d'usuari amb signals
├── guards/
│   └── auth.guard.ts                  # CanActivateFn amb returnUrl
├── models/
├── adaptadors/
└── mocks/
```

**Criteri de separació:** una *page* és un component que el Router carrega en una URL; un *component* és una peça que les pàgines componen; una *feature* és una àrea amb rutes pròpies que es carrega sencera de manera diferida. Els serveis, models, adaptadors i guards no depenen de cap pantalla.

## Decisions de rendiment

- `OnPush` a `LlistaMovieComponent`, `TargetaMovieComponent`, `EtiquetaMovieComponent` i `EstadistiquesMovieComponent`
- Virtualització amb `cdk-virtual-scroll-viewport` (itemSize 220)
- `@defer (on viewport)` per a les estadístiques
- Preloading: `withPreloading(PreloadAllModules)`

## Build

- Comanda: `ng build`
- Mida inicial: **XXX kB raw / YYY kB transfer** (copieu *Initial total* del vostre `ng build`)
- Chunks lazy: cataleg-page, detall-page, login-page, estadistiques-page, admin-page, admin-routes, estadistiques-movie (copieu mides i noms reals de la vostra sortida)