import { Component, OnInit, computed, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MovieService } from './services/movie.service';

import {
  BarraFiltresComponent,
  type FiltresMovie,
} from './components/barra-filtres/barra-filtres.component';

import { LlistaMovieComponent } from './components/llista-movie/llista-movie.component';
import { Movie } from './models/movie.model';

import { FormulariMovie } from './components/formulari-movie/formulari-movie.component';

@Component({
  imports: [
    RouterOutlet,
    BarraFiltresComponent,
    LlistaMovieComponent,
    FormulariMovie,
  ],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App implements OnInit {
  readonly movieService = inject(MovieService);

  movies: Movie[] = [];
  moviesFiltrats: Movie[] = [];
  movieSeleccionat: Movie | undefined = undefined;

  carregant = computed(() => {
    const estat = this.movieService.estat().estat;
    return estat === 'inicial' || estat === 'carregant';
  });

  error = computed(() => this.movieService.estat().error);

  filtresActuals: FiltresMovie = {
    text: '',
    categoria: 'Totes',
  };

  constructor() {
    effect(() => {
      const estat = this.movieService.estat();

      if (estat.estat === 'exit') {
        this.movies = estat.movies;
        this.actualitzaFiltres(this.filtresActuals);
      }

      if (estat.estat === 'error') {
        this.movies = [];
        this.moviesFiltrats = [];
      }
    });
  }

  ngOnInit(): void {
    this.movieService.carregarTot();
  }

  actualitzaFiltres(filtres: FiltresMovie): void {
    this.filtresActuals = filtres;

    const text = filtres.text.trim().toLocaleLowerCase('ca');

    this.moviesFiltrats = this.movies.filter((movie) => {
      const categoriaCoincideix =
        filtres.categoria === 'Totes' ||
        movie.categoria === filtres.categoria;

      const contingut =
        `${movie.titol} ${movie.descripcio}`.toLocaleLowerCase('ca');

      const textCoincideix =
        text === '' || contingut.includes(text);

      return categoriaCoincideix && textCoincideix;
    });

    if (
      this.movieSeleccionat &&
      !this.moviesFiltrats.includes(this.movieSeleccionat)
    ) {
      this.movieSeleccionat = undefined;
    }
  }

  seleccionaMovie(movie: Movie): void {
    this.movieSeleccionat = movie;
  }

  tancaDetall(): void {
    this.movieSeleccionat = undefined;
  }

  reintentaCarrega(): void {
    this.movieService.reintentar();
  }
}