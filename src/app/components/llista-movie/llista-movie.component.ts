import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Movie } from '../../models/movie.model';
import { TargetaMovieComponent } from '../targeta-movie/targeta-movie.component';

@Component({
  imports: [ScrollingModule, TargetaMovieComponent],
  selector: 'app-llista-movie',
  styleUrl: './llista-movie.component.scss',
  templateUrl: './llista-movie.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LlistaMovieComponent {
  @Input({ required: true }) movies: Movie[] = [];
  @Input() movieSeleccionatId?: string;
  @Output() selecciona = new EventEmitter<Movie>();

  readonly alcadaFila = 220;

  trackById(_index: number, movie: Movie): string {
    return movie.id;
  }

  propagaSeleccio(movie: Movie): void {
    this.selecciona.emit(movie);
  }
}