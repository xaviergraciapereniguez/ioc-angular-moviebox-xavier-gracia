# Servei MovieService

## 1. Objectiu

El servei `MovieService` centralitza la comunicació entre l'aplicació MovieBox i l'API REST de JSON Server. També gestiona l'estat de les dades, els filtres de cerca i els possibles errors de connexió.

## 2. Ubicació i configuració

El servei es troba a:

`src/app/services/movie.service.ts`

La URL de l'API es construeix a partir de la configuració de l'entorn:

`environment.apiUrl + '/movies'`

En el projecte, JSON Server escolta al port `4301` i ofereix l'endpoint:

`http://localhost:4301/movies`

Les dades es desen al fitxer `tools/api/cataleg.json`.

Per iniciar l'API s'utilitza:

```bash
npm run api
```

## 3. Comunicació HTTP

El servei utilitza `HttpClient` d'Angular per fer les peticions HTTP.

Les operacions principals són:

| Mètode | Operació | Descripció |
|---|---|---|
| `GET` | `obtenirMovies()` | Recupera les pel·lícules de l'API i aplica els filtres. |
| `POST` | `crearMovie()` | Envia una pel·lícula nova a l'API. |

La funció `obtenirMovies()` és privada i s'encarrega de consultar l'endpoint. Utilitza `HttpParams` per enviar el filtre de categoria i aplica el filtratge per text al resultat rebut.

Les respostes de l'API es transformen mitjançant els adaptadors del projecte abans de ser utilitzades per l'aplicació.

## 4. Criteris de cerca

La interfície `CriterisCerca` defineix els paràmetres de cerca:

- `terme`: text que es vol cercar.
- `categoria`: categoria seleccionada. Una cadena buida (`''`) indica que es volen consultar totes les categories.

El mètode públic `cercar()` rep aquests criteris, elimina els espais sobrants del terme i inicia una nova consulta.

El filtratge de text es fa sobre el títol i la descripció de cada pel·lícula, sense distingir entre majúscules i minúscules.

## 5. Gestió reactiva de les consultes

El servei utilitza un `Subject<CriterisCerca>` per transmetre els criteris de cerca.

La cadena de RxJS incorpora:

- `tap()`: desa els darrers criteris i actualitza l'estat a `carregant`.
- `switchMap()`: inicia la consulta corresponent als criteris actuals i cancel·la la subscripció a la consulta anterior quan arriba una cerca nova.
- `map()`: transforma el resultat en un estat de tipus `EstatMovies`.
- `catchError()`: captura els errors i retorna un estat d'error.

Això permet mantenir sincronitzada la interfície amb les consultes a l'API.

## 6. Gestió de l'estat amb signals

El servei utilitza un `signal` de tipus `EstatMovies` per mantenir l'estat de les pel·lícules.

La propietat pública `estat` exposa una versió de només lectura del signal intern.

Els estats possibles són:

| Estat | Significat |
|---|---|
| `inicial` | Encara no s'ha iniciat cap consulta. |
| `carregant` | S'està consultant l'API. |
| `exit` | La consulta ha finalitzat correctament. |
| `error` | S'ha produït un error durant la consulta. |

L'aplicació utilitza aquest estat per mostrar els resultats, l'indicador de càrrega o el missatge d'error corresponent.

## 7. Gestió d'errors i reintents

El mètode privat `gestionarError()` interpreta els errors HTTP i genera missatges comprensibles:

- Estat `0`: no es pot establir connexió amb l'API.
- Estat `404`: recurs no trobat.
- Estat `500`: error intern del servidor.
- Altres estats: missatge genèric amb el codi i la descripció de l'error.

Quan una consulta falla, `catchError()` actualitza l'estat a `error` i conserva el missatge corresponent.

El mètode públic `reintentar()` torna a enviar els darrers criteris de cerca desats a `darrersCriteris`. D'aquesta manera, l'usuari pot repetir la consulta sense haver de tornar a introduir els filtres.

El mètode `carregarTot()` inicia una consulta sense filtres.

## 8. Creació de pel·lícules

El mètode `crearMovie()` rep un objecte `NouMovie` i prepara les dades mitjançant `prepararMovieApi()`.

A continuació, envia una petició `POST` a l'API. Quan la creació finalitza correctament, utilitza `reintentar()` per actualitzar el llistat amb els criteris de cerca que hi havia actius.

## 9. Validació asíncrona de cerques

El mètode `comptarResultats()` consulta les pel·lícules que coincideixen amb un terme i retorna el nombre de resultats.

Aquest mètode s'utilitza des del formulari de filtres per comprovar de manera asíncrona si una cerca pot retornar resultats.

## 10. Resum de mètodes públics

| Mètode | Funció |
|---|---|
| `carregarTot()` | Carrega totes les pel·lícules. |
| `cercar(criteris)` | Executa una cerca amb els criteris indicats. |
| `reintentar()` | Repeteix la darrera consulta. |
| `crearMovie(nou)` | Crea una pel·lícula mitjançant una petició POST. |
| `comptarResultats(terme)` | Retorna el nombre de pel·lícules que coincideixen amb el terme. |

## 11. Tecnologies utilitzades

- Angular `HttpClient` per a les peticions HTTP.
- RxJS (`Observable`, `Subject`, `switchMap`, `map`, `tap` i `catchError`) per al flux reactiu de dades.
- Angular Signals per gestionar l'estat de l'aplicació.
- JSON Server com a API REST local.