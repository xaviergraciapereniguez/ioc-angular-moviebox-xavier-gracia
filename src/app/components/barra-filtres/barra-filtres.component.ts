import {Component, EventEmitter, Input, Output, inject, OnInit, } from '@angular/core';
import {ReactiveFormsModule, FormBuilder, Validators, AsyncValidatorFn,} from '@angular/forms';
import { Observable, of, timer } from 'rxjs';
import { catchError, filter, map, switchMap, take } from 'rxjs';

import { MovieService } from '../../services/movie.service';
import type { Genere } from '../../models/movie.model';

export interface FiltresMovie {
  text: string;
  categoria: Genere | 'Totes';
}

@Component({
  selector: 'app-barra-filtres',
  standalone: true,
  imports: [ReactiveFormsModule],
  styleUrl: './barra-filtres.component.scss',
  templateUrl: './barra-filtres.component.html',
})
export class BarraFiltresComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly movieService = inject(MovieService);

  private readonly CLAU_HISTORIAL = 'moviebox_historial_cerques';

  @Output() filtresCanviats = new EventEmitter<FiltresMovie>();

  @Input()
  set valorsInicials(filtres: FiltresMovie | undefined) {

    if (filtres) {

    this.formulari.patchValue(filtres, {
      emitEvent: false,
    });

  }

}

  historial: string[] = [];

  categories: Array<Genere | 'Totes'> = [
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

  private readonly validarTermeApi: AsyncValidatorFn = (
    control,
  ): Observable<null | { senseResultats: true }> => {
    const terme = String(control.value ?? '').trim();

    if (!terme || terme.length < 3) {
      return of(null);
    }

    return timer(500).pipe(
      switchMap(() => this.movieService.comptarResultats(terme)),
      map((total) =>
        total > 0 ? null : { senseResultats: true as const },
      ),
      catchError(() => of(null)),
    );
  };

  readonly formulari = this.fb.nonNullable.group({
    text: [
      '',
      [Validators.minLength(3)],
      [this.validarTermeApi],
    ],
    categoria: ['Totes' as Genere | 'Totes'],
  });

  ngOnInit(): void {
    this.carregaHistorial();
  }

  private carregaHistorial(): void {
    try {
      const dades = localStorage.getItem(this.CLAU_HISTORIAL);

      if (dades) {
        const historialLlegit: unknown = JSON.parse(dades);

        if (
          Array.isArray(historialLlegit) &&
          historialLlegit.every((terme) => typeof terme === 'string')
        ) {
          this.historial = historialLlegit.slice(0, 5);
        }
      }
    } catch (error) {
      console.error('No s’ha pogut carregar l’historial:', error);
      this.historial = [];
    }
  }

  private desaHistorial(terme: string): void {
    const cerca = terme.trim().toLocaleLowerCase('ca');

    if (!cerca || this.historial[0] === cerca) {
      return;
    }

    this.historial.unshift(cerca);
    this.historial = this.historial.slice(0, 5);

    try {
      localStorage.setItem(
        this.CLAU_HISTORIAL,
        JSON.stringify(this.historial),
      );
    } catch (error) {
      console.error('No s’ha pogut desar l’historial:', error);
    }
  }


recuperaCerca(terme: string): void {
  const control = this.formulari.controls.text;

  control.markAsTouched();

  this.formulari.statusChanges
    .pipe(
      filter((estat) => estat !== 'PENDING'),
      take(1),
    )
    .subscribe((estat) => {
      if (estat === 'VALID') {
        this.aplicaFiltres();
      }
    });

  control.setValue(terme);
}


  aplicaFiltres(): void {
    if (this.formulari.invalid || this.formulari.pending) {
      this.formulari.markAllAsTouched();
      return;
    }

    const valors = this.formulari.getRawValue();

    this.desaHistorial(valors.text);

    this.filtresCanviats.emit({
      text: valors.text.trim().toLocaleLowerCase('ca'),
      categoria: valors.categoria,
    });
  }

  restableixFiltres(): void {
    this.formulari.reset({
      text: '',
      categoria: 'Totes',
    });

    this.aplicaFiltres();
  }
}