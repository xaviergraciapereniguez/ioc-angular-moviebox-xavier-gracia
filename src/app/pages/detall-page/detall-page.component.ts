import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

type Pestanya = 'descripcio' | 'dades';

interface EstatDetall {
  carregant: boolean;
  movie?: Movie;
  error?: string;
}

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-detall-page',
  styleUrl: './detall-page.component.scss',
  templateUrl: './detall-page.component.html',
})
export class DetallPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly movieService = inject(MovieService);

  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(
      map((params): Pestanya => (params.get('tab') === 'dades' ? 'dades' : 'descripcio'))
    ),
    { initialValue: 'descripcio' as Pestanya }
  );

  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) =>
        this.movieService.obtenirPerId(id).pipe(
          map((movie): EstatDetall => ({ carregant: false, movie })),
          catchError(() =>
            of<EstatDetall>({
              carregant: false,
              error: "No s'ha trobat cap pel·lícula amb aquest identificador.",
            })
          ),
          startWith<EstatDetall>({ carregant: true })
        )
      )
    ),
    { initialValue: { carregant: true } as EstatDetall }
  );

  canviaPestanya(tab: Pestanya): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  tornaAlCataleg(): void {
    this.router.navigate(['/pellicules']);
  }
}