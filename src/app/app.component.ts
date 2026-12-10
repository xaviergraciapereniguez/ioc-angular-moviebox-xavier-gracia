import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MovieService } from './services/movie.service';
import { filter } from 'rxjs';

import { AuthService } from './services/auth.service';


interface Molla {
  etiqueta: string;
  url: string;
}

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})

export class App {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly auth = inject(AuthService);   // secció 5; fins llavors, comenteu aquesta línia i el seu ús a la plantilla

  readonly molles = signal<Molla[]>([]);

  constructor() {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    ).subscribe(() => this.molles.set(this.construeixMolles()));
  }

  /** Recorre la ruta activa i recull els breadcrumb de cada nivell */
  private construeixMolles(): Molla[] {
    const molles: Molla[] = [{ etiqueta: 'Inici', url: '/' }];
    let url = '';
    let actual = this.route.root;

    while (actual.firstChild) {
      actual = actual.firstChild;
      const segments = actual.snapshot.url.map((s) => s.path).join('/');
      if (segments) {
        url += `/${segments}`;
      }
      const etiqueta = actual.snapshot.data['breadcrumb'];
      if (etiqueta && molles[molles.length - 1].etiqueta !== etiqueta) {
        molles.push({ etiqueta, url });
      }
    }
    return molles;
  }
}