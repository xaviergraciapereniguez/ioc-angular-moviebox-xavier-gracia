# MovieBox

## Autor/a

Xavi Gracia

## Descripció

MovieBox és una aplicació web desenvolupada amb Angular que permet consultar, filtrar i crear pel·lícules mitjançant una API REST local.

El projecte forma part de les activitats d'avaluació contínua del CFGS de Desenvolupament d'Aplicacions Web de l'Institut Obert de Catalunya.

## Versions utilitzades

- Angular CLI: 22.2.1
- Angular: 22.2.1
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
npm start
```

L'aplicació estarà disponible a:

`http://localhost:4200/`

## Proves i compilació

Executar les proves:

```bash
npm test -- --watch=false
```

Generar la compilació de producció:

```bash
npm run build
```

## Estat del projecte

Exercici 5 – Serveis, API REST, formularis reactius, gestió d'errors i accessibilitat.

Funcionalitats implementades:

- Consulta de pel·lícules mitjançant una API REST.
- Creació de pel·lícules mitjançant peticions POST.
- Adaptació i normalització de les dades de l'API.
- Filtratge combinat per text i categoria.
- Gestió reactiva de les peticions amb RxJS.
- Gestió dels estats de càrrega, èxit i error.
- Missatge d'error quan l'API no està disponible.
- Botó **Reintentar** per repetir l'última consulta.
- Formularis reactius amb validacions síncrones i asíncrones.
- Historial de cerques persistent amb `localStorage`.
- Missatges d'estat i d'error accessibles.
- Disseny adaptable a dispositius mòbils i escriptoris.

## Documentació tècnica

La documentació complementària es troba a la carpeta `docs/`:

- [`models.md`](docs/models.md): models TypeScript i adaptadors de dades.
- [`serveis.md`](docs/serveis.md): comunicació HTTP, RxJS, estats i gestió d'errors.
- [`formularis.md`](docs/formularis.md): formularis reactius, validacions i historial de cerques.

## Branca de treball

`ra3-serveis`

## Repositori

https://github.com/xaviergraciapereniguez/ioc-angular-moviebox-xavier-gracia