export type Genere = 'Drama' | 'Comedia' | 'Acció' | 'Documental' | 'Romàntic' | 'Drama bèl·lic' | 'Crim' | 'Drama judicial' | 'Fantasia'| 'Ciència-ficció';

export type EstatServei = 'inicial' | 'carregant' | 'exit' | 'error';

export interface EstatMovies {
  estat: EstatServei;
  movies: Movie[];
  error?: string;
}

export interface Movie {
  id: string;
  titol: string;
  descripcio: string;
  categoria: Genere;
  dataActualitzacio: string;   
  valoracio: number;           
  destacat?: boolean;
}

export type NouMovie = Omit<Movie, 'id'>;

export interface MovieApiResponse {
  id: string;
  titol: string;
  descripcio: string;
  categoria: string;
  dataActualitzacio: string;
  valoracio: number;
  destacat: boolean;
}