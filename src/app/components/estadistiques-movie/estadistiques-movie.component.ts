import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Movie } from '../../models/movie.model';

@Component({
  imports: [DecimalPipe],
  selector: 'app-estadistiques-movie',
  styleUrl: './estadistiques-movie.component.scss',
  templateUrl: './estadistiques-movie.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EstadistiquesMovieComponent {
  @Input({ required: true }) movies: Movie[] = [];

  get valoracioMitjana(): number {
    if (this.movies.length === 0) return 0;
    return this.movies.reduce((suma, m) => suma + m.valoracio, 0) / this.movies.length;
  }

  get perGenere(): { genere: string; total: number }[] {
    const recompte = new Map<string, number>();
    for (const movie of this.movies) {
      recompte.set(movie.categoria, (recompte.get(movie.categoria) ?? 0) + 1);
    }
    return [...recompte].map(([genere, total]) => ({ genere, total }));
  }
}