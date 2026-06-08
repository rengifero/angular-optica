import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const query = `
     query GetUserer($username: String!, $password: String!) { 
    usuario(username: $username, password: $password) { 
      id_usuario 
      username 
      password   
    } 
  }`;

@Injectable({
  providedIn: 'root',
})
export class AuthCredentialsService {
  constructor() {}
  private readonly http = inject(HttpClient);
  private HOST = 'http://localhost:3000/graphql';
  private fullUrl = this.HOST;

  result: boolean = false;

  /*  validar contra DB user and passowrd, if valid return credentials, else throw error.
   */ _validauser(username: String, pass: String): Observable<any> {
    return this.http.post(this.fullUrl, {
      query: query,
      variables: { username: username, password: pass },
    });
  }
}
