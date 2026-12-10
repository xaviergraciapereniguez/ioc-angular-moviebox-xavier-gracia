
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, Subject, catchError, map, of, switchMap, tap } from 'rxjs';

import {
  adaptarMovieApi,
  adaptarMoviesApi,
  prepararMovieApi,
} from '../adaptadors/movie.adaptador';
import {
  Movie,
  MovieApiResponse,
  EstatMovies,
  NouMovie,
} from '../models/movie.model';
import { environment } from '../../environments/environment';

export interface CriterisCerca {
  terme: string;
  categoria: string; // '' = totes les categories
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/movies`;

  // Flux de criteris de cerca
  private readonly criterisInicials: CriterisCerca = {
    terme: '',
    categoria: ''
  };

  private readonly criteris$ = new Subject<CriterisCerca>();
  private darrersCriteris = this.criterisInicials;

  // Estat del servei exposat com a signal de només lectura
  private readonly estatSignal = signal<EstatMovies>({
    estat: 'inicial',
    movies: []
  });

  readonly estat = this.estatSignal.asReadonly();

  constructor() {
    this.criteris$.pipe(
      tap((criteris) => {
        this.darrersCriteris = criteris;
        this.estatSignal.set({
          estat: 'carregant',
          movies: []
        });
      }),

      // Cancel·la la petició anterior si arriba una cerca nova
      switchMap((criteris) =>
        this.obtenirMovies(criteris).pipe(
          map((movies): EstatMovies => ({
            estat: 'exit',
            movies
          })),
          catchError((error: HttpErrorResponse) =>
            of<EstatMovies>({
              estat: 'error',
              movies: [],
              error: this.gestionarError(error)
            })
          )
        )
      )
    ).subscribe((estat) => this.estatSignal.set(estat));
  }

  carregarTot(): void {
    this.cercar(this.criterisInicials);
  }

  cercar(criteris: CriterisCerca): void {
    this.criteris$.next({
      terme: criteris.terme.trim(),
      categoria: criteris.categoria
    });
  }

  reintentar(): void {
    this.criteris$.next(this.darrersCriteris);
  }

crearMovie(nou: NouMovie): Observable<Movie> {
  return this.http
    .post<MovieApiResponse>(this.apiUrl, prepararMovieApi(nou))
    .pipe(
      map(adaptarMovieApi),
      tap(() => this.reintentar())
    );
}

  comptarResultats(terme: string): Observable<number> {
    return this.obtenirMovies({
      terme,
      categoria: ''
    }).pipe(
      map((movies) => movies.length)
    );
  }

  obtenirPerId(id: string): Observable<Movie>{
     return this.http.get<MovieApiResponse>(`${this.apiUrl}/${id}`).pipe(
    map(adaptarMovieApi)
  );
  }

  private obtenirMovies(
    criteris: CriterisCerca
  ): Observable<Movie[]> {
    let params = new HttpParams();

    if (criteris.categoria) {
      params = params.set('categoria', criteris.categoria);
    }

    return this.http.get<MovieApiResponse[]>(this.apiUrl, { params }).pipe(
      map(adaptarMoviesApi),
      map((movies) => this.filtrarPerTerme(movies, criteris.terme))
    );
  }

  private filtrarPerTerme(
    movies: Movie[],
    terme: string
  ): Movie[] {
    const text = terme.trim().toLocaleLowerCase('ca');

    if (text.length < 3) {
      return movies;
    }

    return movies.filter((movie) =>
      `${movie.titol} ${movie.descripcio}`
        .toLocaleLowerCase('ca')
        .includes(text)
    );
  }

  private gestionarError(error: HttpErrorResponse): string {
    switch (error.status) {
      case 0:
        return 'No es pot connectar amb l\'API. Comproveu que npm run api està actiu.';
      case 404:
        return 'Recurs no trobat. Verifiqueu la URL de l\'API.';
      case 500:
        return 'Error intern del servidor.';
      default:
        return `Error inesperat (${error.status}): ${error.message}`;
    }
  }
}
