import {
  Genere,
  Movie,
  NouMovie,
  MovieApiResponse,
} from '../models/movie.model';

const GENERES_VALIDOS: Genere[] = [
  'Drama',
  'Acció',
  'Romàntic',
  'Ciència-ficció',
  'Comedia',
  'Fantasia',
  'Documental',
  'Drama bèl·lic',
  'Crim',
  'Drama judicial',
];

const IMATGE_PER_DEFECTE =
  'https://placehold.co/300x450?text=Sense+imatge';

function normalitzaCategoria(categoria: string): Genere {
  const categoriaNeta = categoria.trim().toLocaleLowerCase('ca');

  const genere = GENERES_VALIDOS.find(
    (item) => item.toLocaleLowerCase('ca') === categoriaNeta,
  );

  if (!genere) {
    throw new Error(`Gènere no reconegut: ${categoria}`);
  }

  return genere;
}

function numeroSegur(valor: unknown, perDefecte = 0): number {
  const numero = Number(valor);

  return Number.isFinite(numero) ? numero : perDefecte;
}

function booleanSegur(valor: boolean | string | undefined): boolean {
  return valor === true || valor === 'true';
}

export function adaptarMovieApi(apiMovie: MovieApiResponse): Movie {
  return {
    id: apiMovie.id,
    titol: (apiMovie.titol ?? '').trim(),
    descripcio: (apiMovie.descripcio ?? '').trim(),
    categoria: normalitzaCategoria(apiMovie.categoria),
    dataActualitzacio: (apiMovie.dataActualitzacio ?? '').trim(),
    valoracio: numeroSegur(apiMovie.valoracio),
    destacat: booleanSegur(apiMovie.destacat),
  };
}

export function adaptarMoviesApi(apiMovies: MovieApiResponse[]): Movie[] {
  return apiMovies.map(adaptarMovieApi);
}

export function prepararMovieApi(
  nou: NouMovie
): Omit<MovieApiResponse, 'id'> {
  return {
    titol: nou.titol.trim(),
    descripcio: nou.descripcio.trim(),
    categoria: nou.categoria,
    dataActualitzacio: nou.dataActualitzacio.trim(),
    valoracio: Number(nou.valoracio),
    destacat: nou.destacat ?? false,
  };
}