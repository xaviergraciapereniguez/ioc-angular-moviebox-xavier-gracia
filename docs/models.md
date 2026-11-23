# Models TypeScript i adaptadors

## 1. Objectiu

Separar les dades rebudes de l'API de les dades internes utilitzades per l'aplicació per poder tipar, normalitzar i validar les dades abans de mostrar-les a la interfície.

## 2. Fitxers del projecte

| Fitxer | Responsabilitat |
|---|---|
| `src/app/models/movie.model.ts` | Defineix els models `Movie`, `MovieApiResponse`, `NouMovie`, `EstatMovies` i el tipus `Genere`. |
| `src/app/adaptadors/movie.adaptador.ts` | Transforma i normalitza les dades rebudes de l'API. |
| `src/app/adaptadors/movie.adaptador.spec.ts` | Conté les proves unitàries dels adaptadors. |
| `src/app/services/movie.service.ts` | Consulta l'API i utilitza els adaptadors abans de retornar les dades. |

## 3. Models TypeScript

### MovieApiResponse

COnté l'estructura de les dades retornades per l'API JSON Server.

Els camps són:

- `id`: identificador de tipus `string`.
- `titol`: títol de la pel·lícula.
- `descripcio`: descripció.
- `categoria`: categoria rebuda com a text.
- `dataActualitzacio`: data en format text.
- `valoracio`: valoració numèrica. Estrelles o puntuació sobre 10 encara per decidir
- `destacat`: indicador booleà.

### Movie

Model intern utilitzat pels components de MovieBox.

Conté els mateixos camps, però la categoria està tipada amb `Genere`. L'identificador es conserva com a cadena de text per garantir la compatibilitat amb els identificadors generats per JSON Server.

### NouMovie

Es defineix mitjançant:

`Omit<Movie, 'id'>`

Representa una pel·lícula nova abans de ser enviada a l'API. No inclou l'identificador perquè aquest el genera JSON Server.

### Genere

És un tipus d'unió que limita les categories disponibles a les definides pel projecte, com ara Drama, Comedia, Acció, Documental, Fantasia i Ciència-ficció.

### EstatMovies i EstatServei

`EstatServei` defineix els estats possibles del servei:

- `inicial`
- `carregant`
- `exit`
- `error`

`EstatMovies` agrupa l'estat actual, la llista de pel·lícules i, opcionalment, el missatge d'error.

## 4. Adaptador normalitzador

L'adaptador es troba a `src/app/adaptadors/movie.adaptador.ts`.

Les funcions principals són:

- `adaptarMovieApi()`: transforma una pel·lícula individual de l'API en un objecte `Movie`.
- `adaptarMoviesApi()`: adapta una llista completa de pel·lícules.
- `prepararMovieApi()`: prepara les dades d'una pel·lícula nova abans d'enviar-les a l'API.
- `normalitzaCategoria()`: comprova que la categoria rebuda sigui una de les categories admeses.
- `numeroSegur()`: converteix un valor a número i utilitza un valor per defecte si no és vàlid.
- `booleanSegur()`: normalitza el camp `destacat` a un valor booleà.

També s'utilitza `trim()` per eliminar espais sobrants dels camps de text.

Les categories no reconegudes generen un error explícit per evitar dades inconsistents.

## 5. Taula de mapatge API → model intern

| Camp de l'API | Camp del model intern | Transformació |
|---|---|---|
| `id` | `id` | Es conserva com a `string`. |
| `titol` | `titol` | Eliminació d'espais amb `trim()`. |
| `descripcio` | `descripcio` | Eliminació d'espais amb `trim()`. |
| `categoria` | `categoria` | Normalització i validació mitjançant `Genere`. |
| `dataActualitzacio` | `dataActualitzacio` | Eliminació d'espais amb `trim()`. |
| `valoracio` | `valoracio` | Conversió segura a número. |
| `destacat` | `destacat` | Normalització a valor booleà. |

## 6. Integració amb el servei

El servei `MovieService` consulta l'endpoint `/movies` mitjançant `HttpClient`.

Les respostes es tipen com a `MovieApiResponse[]` i es transformen amb `adaptarMoviesApi()` abans de ser utilitzades per la resta de l'aplicació.

Quan es crea una pel·lícula, `prepararMovieApi()` prepara les dades i elimina l'identificador abans de fer la petició POST.

D'aquesta manera, els components treballen amb objectes `Movie` i no directament amb la resposta original de l'API.