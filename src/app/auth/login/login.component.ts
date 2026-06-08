import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { environment } from '@env/environment';

import { AuthenticationService } from '@app/auth';
import { ActivatedRoute, Router } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { AuthStore } from '../store/auth.store';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false,
})
export class LoginComponent {
  private destroyRef = inject(DestroyRef);

  // Inyección del store de señales
  protected readonly store = inject(AuthStore);

  version: string | null = environment.version;
  // 3. Definir variables para los datos
  username = '';
  password = '';
  constructor(
    private readonly _router: Router,
    private readonly _route: ActivatedRoute,
    private readonly _authService: AuthenticationService,
  ) {}

  async login() {
    try {
      // 1. Esperamos la respuesta del servicio
      const res = await lastValueFrom(
        this._authService
          .login({
            username: this.username,
            password: this.password,
          })
          .pipe(takeUntilDestroyed(this.destroyRef)),
      );

      console.log('Login response res:', res);

      if (res) {
        console.log('Is loading:', this.store.isLoading());
        console.log('User full name:', this.store.userFullName());
        // Despachamos los valores directamente al método reactivo del store
        this.store.login({
          username: this.username,
          password: this.password,
        });

        console.log('Login successful');
        // 2. Esperamos a que la navegación a dashboard termine antes de seguir
        await this._router.navigate([this._route.snapshot.queryParams['redirect'] || '/dashboard'], { replaceUrl: true });
        console.log('Navigated to dashboard');
      } else {
        this.username = '';
        this.password = '';
        console.log('Login FALLIDO!');
        // 2. Esperamos a que la navegación a login termine antes de seguir
        await this._router.navigate([this._route.snapshot.queryParams['redirect'] || '/login'], { replaceUrl: true });
        console.log('Navigated to login');
      }
    } catch (error) {
      alert('Login failed , vuelva a introducir sus credenciales correctamente');
      console.error('Login failed', error);
      this.username = '';
      this.password = '';
    }
  }
}
