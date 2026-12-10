import { Component, OnInit, computed, inject } from '@angular/core';

import { EstadistiquesMovieComponent } from '../../components/estadistiques-movie/estadistiques-movie.component';
import { MovieService } from '../../services/movie.service';

@Component({
  imports: [EstadistiquesMovieComponent],
  selector: 'app-estadistiques-page',
  styleUrl: './estadistiques-page.component.scss',
  templateUrl: './estadistiques-page.component.html',
})
export class EstadistiquesPage implements OnInit {
  private readonly movieService = inject(MovieService);

  readonly movies = computed(() => this.movieService.estat().movies);

  ngOnInit(): void {
    this.movieService.carregarTot();
  }
}