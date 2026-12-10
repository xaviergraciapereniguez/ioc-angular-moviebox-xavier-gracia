import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.component.scss',
  templateUrl: './login-page.component.html',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly error = signal('');

  readonly formulari = new FormGroup({
    nom: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
    contrasenya: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  get returnUrl(): string {
    return this.route.snapshot.queryParamMap.get('returnUrl') ?? '/pellicules';
  }

  entra(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }
    const { nom, contrasenya } = this.formulari.getRawValue();

    if (!this.auth.inicia(nom, contrasenya)) {
      this.error.set('Credencials no vàlides. Comproveu el nom (3 caràcters com a mínim) i la contrasenya.');
      return;
    }

    this.error.set('');
    this.router.navigateByUrl(this.returnUrl);
  }
}