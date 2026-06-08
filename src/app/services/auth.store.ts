import { computed, inject } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { AuthenticationService } from './authentication.service'; // Tu servicio de API
import { Credentials, LoginContext } from './models'; // Tus interfaces
import { pipe, switchMap, tap, catchError, of } from 'rxjs';

// 1. Definimos la estructura del estado
export interface AuthState {
  user: Credentials | null;
  isLoading: boolean;
  error: string | null;
}

// 2. Estado inicial por defecto
const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' }, // Hace que el store sea global (Singleton)

  // A. Inicializamos el estado interno
  withState<AuthState>(() => {
    // Intentar recuperar sesión existente al arrancar la app
    const saved = localStorage.getItem('user_session') || sessionStorage.getItem('user_session');
    return saved ? { user: JSON.parse(saved), isLoading: false, error: null } : initialState;
  }),

  // B. Selectores computados (Reactivos y optimizados)
  withComputed(({ user }) => ({
    isAuthenticated: computed(() => !!user()),
    isAdmin: computed(() => user()?.roles.includes('admin') ?? false),
    userFullName: computed(() => (user() ? `${user()?.firstName} ${user()?.lastName}` : '')),
  })),

  // C. Métodos para mutar el estado y manejar efectos asíncronos
  withMethods((store, authService = inject(AuthenticationService)) => ({
    // Método asíncrono e inmune a race-conditions usando rxMethod
    login: rxMethod<LoginContext>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap((context) =>
          authService.login(context).pipe(
            tap((credentials) => {
              // Actualizamos el estado del Signal Store
              patchState(store, { user: credentials, isLoading: false });

              // Persistencia opcional basada en la bandera 'remember'
              const storage = context.remember ? localStorage : sessionStorage;
              storage.setItem('user_session', JSON.stringify(credentials));
            }),
            catchError((err) => {
              patchState(store, {
                error: err.message || 'Error de autenticación',
                isLoading: false,
              });
              return of(null);
            }),
          ),
        ),
      ),
    ),

    // Método síncrono para cerrar sesión
    logout(): void {
      patchState(store, initialState);
      localStorage.removeItem('user_session');
      sessionStorage.removeItem('user_session');
    },

    // Limpiar errores de la UI de forma manual
    clearError(): void {
      patchState(store, { error: null });
    },
  })),
);
