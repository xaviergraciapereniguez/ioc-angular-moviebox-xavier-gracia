
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

import { MovieService } from '../../services/movie.service';
import { Genere, NouMovie } from '../../models/movie.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulari-movie',
  styleUrl: './formulari-movie.component.scss',
  templateUrl: './formulari-movie.component.html',
})
export class FormulariMovie {
  private readonly fb = inject(FormBuilder);
  private readonly movieService = inject(MovieService);

  readonly generes: Genere[] = [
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

  enviant = false;
  missatgeExit = '';
  missatgeError = '';

  readonly formulari = this.fb.nonNullable.group({
    titol: ['', [Validators.required, Validators.minLength(2)]],
    descripcio: ['', [Validators.required, Validators.minLength(10)]],
    categoria: ['Drama' as Genere, Validators.required],
    dataActualitzacio: ['', Validators.required],
    valoracio: [0, [Validators.required, Validators.min(0), Validators.max(5)]],
    destacat: [false],
  });

  crearMovie(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    this.enviant = true;
    this.missatgeExit = '';
    this.missatgeError = '';

    const novaMovie: NouMovie = this.formulari.getRawValue();

    this.movieService.crearMovie(novaMovie).subscribe({
      next: (movie) => {
        this.enviant = false;
        this.missatgeExit = `La pel·lícula "${movie.titol}" s'ha creat correctament.`;

        this.formulari.reset({
          titol: '',
          descripcio: '',
          categoria: 'Drama',
          dataActualitzacio: '',
          valoracio: 0,
          destacat: false,
        });
      },
      error: (error: HttpErrorResponse) => {
        this.enviant = false;
        this.missatgeError =
          error.error?.message ?? 'No s\'ha pogut crear la pel·lícula.';
      },
    });
  }
}
