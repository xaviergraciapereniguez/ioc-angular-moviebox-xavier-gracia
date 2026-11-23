# Formularis reactius de MovieBox

## 1. Objectiu

MovieBox utilitza formularis reactius d'Angular per gestionar la cerca de pel·lícules i la creació de nous registres.

Els formularis permeten validar les dades abans d'utilitzar-les i separar la lògica de la interfície de la comunicació amb l'API.

## 2. Formulari de cerca i filtres

El formulari de cerca es troba al component:

`src/app/components/barra-filtres/`

Utilitza formularis reactius d'Angular i permet filtrar les pel·lícules mitjançant dos camps:

- **Text de busqueda:** permet cercar coincidències en el títol i la descripció.
- **Categoria:** permet seleccionar una categoria concreta o mostrar-les totes.

El component comunica els criteris seleccionats a la resta de l'aplicació mitjançant l'esdeveniment `filtresCanviats`.

## 3. Validació síncrona

El camp de text incorpora una validació de longitud mínima de tres caràcters.

Aquesta validació es realitza al mateix formulari, sense necessitat de consultar l'API.

Quan el valor no compleix les condicions, es mostra un missatge d'error a la interfície.

## 4. Validació asíncrona

El formulari també incorpora una validació asíncrona que consulta el servei `MovieService`.

El mètode `comptarResultats()` permet comprovar si el terme introduït retorna resultats.

La validació incorpora un retard de 500 mil·lisegons mitjançant `timer(500)` abans de fer la consulta. Això evita enviar peticions immediatament mentre l'usuari està escrivint.

Si no hi ha coincidències, es mostra el missatge corresponent.

Durant la validació es pot mostrar un indicador d'espera per informar l'usuari que s'està comprovant el terme.

## 5. Historial de cerques

El formulari de filtres desa un historial de cerques a `localStorage`.

La clau utilitzada és:

`moviebox_historial_cerques`

El funcionament és el següent:

- Es desa el terme de cerca introduït.
- Es normalitza el text per evitar duplicats consecutius.
- Es conserven les cinc cerques més recents.
- L'usuari pot recuperar una cerca anterior seleccionant-la de l'historial.
- L'historial es manté després de tancar o actualitzar la pàgina.

Les operacions de lectura i escriptura a `localStorage` estan protegides amb `try/catch` per gestionar possibles errors d'accés a l'emmagatzematge.

## 6. Formulari de creació de pel·lícules

El formulari de creació es troba al component:

`src/app/components/formulari-movie/`

Utilitza formularis reactius per recollir les dades necessàries per crear una pel·lícula.

Les dades s'envien al servei `MovieService` mitjançant el mètode `crearMovie()`, que realitza una petició POST a l'API.

Quan la creació finalitza correctament, el servei torna a carregar els resultats de la cerca actual.

## 7. Validació del formulari de creació

Els camps del formulari incorporen validacions per evitar l'enviament de dades incompletes o incorrectes.

Entre les validacions implementades hi ha:

- Títol obligatori i amb una longitud mínima de dos caràcters.
- Descripció amb una longitud mínima de deu caràcters.

Els missatges d'error es mostren quan el camp corresponent ha estat modificat o visitat i no compleix les validacions.

Durant l'enviament, el formulari informa de l'estat de l'operació i evita nous enviaments mentre la petició està en curs.

## 8. Accessibilitat

Els formularis incorporen mesures d'accessibilitat per facilitar-ne l'ús:

- Cada camp disposa d'una etiqueta `label` associada al seu identificador mitjançant `for` i `id`.
- Els missatges d'error utilitzen `role="alert"` quan és necessari.
- Els missatges d'estat utilitzen `role="status"` quan correspon.
- Els camps poden relacionar-se amb els seus missatges d'error mitjançant `aria-describedby`.
- Els controls mantenen estils de focus visibles per facilitar la navegació amb teclat.

## 9. Disseny adaptable

Els formularis utilitzen CSS responsive per adaptar-se a diferents amplades de pantalla.

En pantalles grans, els camps poden distribuir-se en diverses columnes. En dispositius mòbils, la disposició passa a una sola columna per facilitar la lectura i la interacció.