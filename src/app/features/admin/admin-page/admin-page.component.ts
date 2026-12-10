import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormulariMovie } from '../../../components/formulari-movie/formulari-movie.component';
import { AuthService } from '../../../services/auth.service';

@Component({
  imports: [FormulariMovie, RouterLink],
  selector: 'app-admin-page',
  styleUrl: './admin-page.component.scss',
  templateUrl: './admin-page.component.html',
})
export class AdminPage {
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  vesAlCataleg(): void {
    this.router.navigate(['/pellicules']);
  }
}