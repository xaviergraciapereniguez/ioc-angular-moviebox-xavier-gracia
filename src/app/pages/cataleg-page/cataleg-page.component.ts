import {
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  ActivatedRoute,
  ParamMap,
  Router,
} from '@angular/router';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { distinctUntilChanged, map } from 'rxjs';

import {
  BarraFiltresComponent,
  FiltresMovie,
} from '../../components/barra-filtres/barra-filtres.component';

import { LlistaMovieComponent } from '../../components/llista-movie/llista-movie.component';

import { MovieService } from '../../services/movie.service';

import { Genere, Movie } from '../../models/movie.model';

@Component({
  selector: 'app-cataleg-page',
  imports: [
    BarraFiltresComponent,
    LlistaMovieComponent,
  ],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss',
})
export class CatalegPage implements OnInit {

  readonly movieService = inject(MovieService);

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly filtresActuals = signal<FiltresMovie>({
    text: '',
    categoria: 'Totes',
  });

  readonly movies = computed<Movie[]>(() => {
    const estat = this.movieService.estat();
    return estat.estat === 'exit' ? estat.movies : [];
  });

  carregant = computed(() => {
    const estat = this.movieService.estat().estat;

    return estat === 'inicial' || estat === 'carregant';
  });

  error = computed(() => this.movieService.estat().error);

  
  ngOnInit(): void {

    this.route.queryParamMap
      .pipe(
        map((params) => this.llegeixFiltresUrl(params)),

        distinctUntilChanged((anterior, actual) =>
          anterior.text === actual.text &&
          anterior.categoria === actual.categoria
        ),

        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((filtres) => {

        this.filtresActuals.set(filtres);
          this.movieService.cercar({
            terme: filtres.text,
            categoria:
              filtres.categoria === 'Totes'
                ? ''
              : filtres.categoria,
        });

      });

  }

  private llegeixFiltresUrl(params: ParamMap): FiltresMovie {

    const text = params.get('terme') ?? '';

    const categoria = params.get('categoria') ?? 'Totes';

    const categoriesValides: Array<Genere | 'Totes'> = [
      'Totes',
      'Drama',
      'Comedia',
      'Acció',
      'Documental',
      'Romàntic',
      'Drama bèl·lic',
      'Crim',
      'Drama judicial',
      'Fantasia',
      'Ciència-ficció',
    ];

    const categoriaValida = categoriesValides.includes(
      categoria as Genere | 'Totes'
    );

    return {
      text,
      categoria: categoriaValida
        ? categoria as Genere | 'Totes'
        : 'Totes',
    };

  }

  actualitzaFiltres(filtres: FiltresMovie): void {

    this.router.navigate([], {
      relativeTo: this.route,

      queryParams: {
        terme: filtres.text.trim() || null,

        categoria:
          filtres.categoria === 'Totes'
            ? null
            : filtres.categoria,
      },

      queryParamsHandling: 'merge',
    });

  }

  veureDetall(movie: Movie): void {

    this.router.navigate(
      ['/pellicules', movie.id],
      {
        queryParams: {
          tab: 'descripcio',
        },
      }
    );

  }

  reintentaCarrega(): void {

    this.movieService.reintentar();

  }

}