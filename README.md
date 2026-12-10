# MovieBox

## Autor/a

Xavi Gracia

## Descripció

MovieBox és una aplicació web desenvolupada amb Angular que permet consultar, filtrar i consultar el detall de pel·lícules, iniciar sessió (simulat) i, amb sessió, afegir-ne de noves mitjançant una API REST local.

El projecte forma part de les activitats d'avaluació contínua del CFGS de Desenvolupament d'Aplicacions Web de l'Institut Obert de Catalunya.

## Versions utilitzades

- Angular CLI: 22.2.1
- Angular: 22.2.1
- Angular CDK: 22.2.x
- Node.js: 24.21.0
- npm: 11.13.0
- TypeScript: 6.0.2
- JSON Server: 1.0.0-beta.15

## Requisits previs

Cal tenir instal·lats:

- Node.js i npm.
- Angular CLI.
- Les dependències del projecte.

## Instal·lació

Des de la carpeta arrel del projecte, executar:

```bash
npm install
```

## Execució del projecte

Cal obrir dues terminals a la carpeta arrel del projecte.

**Terminal 1 – API REST**

```bash
npm run api
```

L'API JSON Server s'executa al port `4301`.

Endpoint principal:

`http://localhost:4301/movies`

Les dades es troben a:

`tools/api/cataleg.json`

**Terminal 2 – Aplicació Angular**

```bash
ng serve
```

(també funciona `npm start`). L'aplicació estarà disponible a:

`http://localhost:4200/`

## Proves i compilació

Executar les proves:

```bash
npm test -- --watch=false
```

Generar la compilació de producció:

```bash
ng build
```

Per veure noms de chunk llegibles al resum del build:

```bash
ng build --named-chunks
```

Provar el resultat de producció en local (amb l'API activa):

```bash
npx serve -s dist/ioc-angular-moviebox-xavier-gracia/browser -l 8080
```

L'opció `-s` serveix `index.html` per a qualsevol URL, de manera que la recàrrega en rutes internes (per exemple `/pellicules/1?tab=dades`) funciona.

## Estat del projecte

Exercici 4 (EAC4) – Navegació, arquitectura i optimització (RA4).

Funcionalitats implementades:

- Navegació amb Angular Router standalone: catàleg, detall, estadístiques, login i administració.
- Navegació principal amb `routerLinkActive` i fil d'Ariadna construït a partir de `data.breadcrumb`.
- Ruta comodí (`**`) que redirigeix al catàleg.
- Detall `/pellicules/:id` amb pestanyes controlades per `?tab=`.
- Cerca i filtre conservats a la URL (`?terme=&categoria=`).
- Navegació programàtica amb `Router`.
- Autenticació simulada amb `AuthService` (signals + `localStorage`) i guard funcional `authGuard` amb `returnUrl`.
- Secció d'administració amb lazy loading (`loadChildren`) i preloading (`PreloadAllModules`).
- Optimitzacions: `OnPush`, llista virtualitzada amb Angular CDK i `@defer`.
- Build de producció documentat.

Funcionalitats d'exercicis anteriors:

- Consulta i creació de pel·lícules mitjançant una API REST.
- Adaptació i normalització de les dades de l'API.
- Gestió reactiva de les peticions amb RxJS i gestió dels estats de càrrega, èxit i error.
- Formularis reactius amb validacions síncrones i asíncrones.
- Historial de cerques persistent amb `localStorage`.
- Missatges d'estat i d'error accessibles i disseny adaptable.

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

El mapa complet és a `src/app/app.routes.ts`.

## Ruta protegida i credencials simulades

- Ruta protegida: `/admin/nova` (formulari d'alta de pel·lícules).
- Guard: `src/app/guards/auth.guard.ts`.
- Servei d'autenticació: `src/app/services/auth.service.ts`.
- Credencials simulades: **qualsevol nom d'usuari de 3 caràcters o més** i la contrasenya **`ioc2026`**.
- Sense sessió, el guard redirigeix a `/login?returnUrl=/admin/nova` i, després d'entrar, l'aplicació torna a la ruta sol·licitada.

> Aquest mecanisme és exclusivament didàctic: un guard al client no substitueix l'autenticació ni l'autorització al servidor.

## Decisions de rendiment

- `OnPush` declarat explícitament als components de llista, targeta, etiqueta i estadístiques (a Angular 22 ja és l'estratègia per defecte; la declaració fa visible la decisió). Són components presentacionals amb entrades que canvien per referència.
- Virtualització de la llista de pel·lícules amb Angular CDK (`cdk-virtual-scroll-viewport`, `itemSize` 220).
- `@defer (on viewport)` a la pàgina d'estadístiques: és una secció secundària que no cal per pintar la pantalla, i el seu codi va a un chunk propi.
- Lazy loading de totes les pàgines (`loadComponent`) i de la secció d'administració (`loadChildren`), amb `withPreloading(PreloadAllModules)`.

## Build de producció

- Comanda: `ng build`
- Mida inicial (*Initial total*): **XXX kB raw / YYY kB transfer** (copieu-ho del vostre `ng build`)
- Chunks lazy: catàleg, detall, login, estadístiques, administració (`admin-page` i `admin.routes`) i el component diferit amb `@defer` (`estadistiques-movie`).

El detall del build, el mapa de carpetes i les decisions d'arquitectura són a `docs/navegacio.md`.

## Documentació tècnica

La documentació complementària es troba a la carpeta `docs/`:

- [`models.md`](docs/models.md): models TypeScript i adaptadors de dades.
- [`serveis.md`](docs/serveis.md): comunicació HTTP, RxJS, estats i