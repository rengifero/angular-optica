import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';

import { CredentialsService } from '@app/auth';
import { Credentials } from '@core/entities';
import { HttpClient } from '@angular/common/http';
import { AuthCredentialsService } from './auth-credentials.service';

export interface LoginContext {
  username: string;
  password: string;
  remember?: boolean;
  isMobile?: boolean;
}

/**
 * Provides a base for authentication workflow.
 * The login/logout methods should be replaced with proper implementation.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  constructor(private readonly _credentialsService: CredentialsService) {}
  private readonly http = inject(HttpClient);
  private autentication = inject(AuthCredentialsService);
  /**
   * Authenticates the user.
   * @param context The login parameters.
   * @return The user credentials.
   */

  result: boolean = false;

  login(context: LoginContext): Observable<Credentials> {
    // 1. Retornamos directamente el flujo observable
    return this.autentication._validauser(context.username, context.password).pipe(
      // 2. Transmutamos la respuesta del servidor
      map((response: any) => {
        console.log('Datos recibidos:', response);

        // Verificamos si la data es válida
        if (response && response.data != null) {
          // Creamos la instancia de credenciales con datos reales o mockeados
          return new Credentials({
            username: context.username,
            id: response.data.id || '',
            token: response.data.token || '',
            refreshToken: response.data.refreshToken || '',
            expiresIn: 3600,
            roles: response.data.roles || ['admin'],
            email: response.data.email || 'john@email.com',
            firstName: response.data.firstName || 'John',
            lastName: response.data.lastName || 'Doe',
          });
        } else {
          // Si response.data es null, lanzamos un error para que lo cachee el flujo
          throw new Error('El usuario no existe o la data está vacía.');
        }
      }),

      // 3. 'tap' nos permite ejecutar efectos secundarios (guardar sesión) sin alterar los datos
      tap((credentials: Credentials) => {
        console.log('Guardando credenciales para: ' + credentials.username);
        this._credentialsService.setCredentials(credentials, context.remember);
      }),

      // 4. Capturamos cualquier error (de red, de validación o el throw de arriba)
      catchError((error: any) => {
        console.error('Error en el proceso de login:', error);
        // Devolvemos un observable de error para que el componente sepa que falló
        return throwError(() => new Error(error.message || 'Error de autenticación.'));
      }),
    );
  }

  /**
   * Logs out the user and clear credentials.
   * @return True if the user was logged out successfully.
   */
  logout(): Observable<any> {
    return of(true);
  }
}
