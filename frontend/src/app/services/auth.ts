import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { IAuth } from '../core/model/auth.interface';
import { UpdateAuthDto } from '../core/model/update-auth-dto';
import { environment } from '../../environments/environment';
import { CreateProfileDto } from '../core/model/create-profile.dto';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }): Observable<{ user: IAuth; token: string }> {
    return this.http.post<{ user: IAuth; token: string }>(this.apiUrl + '/auth/login', data, {
      withCredentials: true,
    });
  }

  isLoggedIn(): Observable<boolean> {
    return this.http.get(this.apiUrl + '/auth/profile', { withCredentials: true }).pipe(
      map(() => true), // si responde 200, el usuario está logueado
      catchError(() => of(false))
    );
  }

  logout(): Observable<any> {
    return this.http.post(this.apiUrl + '/auth/logout', {}, { withCredentials: true });
  }

  update(auth: UpdateAuthDto, id: string): Observable<IAuth> {
    return this.http.patch<IAuth>(this.apiUrl + '/auth/' + id, auth, {
      withCredentials: true,
    });
  }

  create(auth: CreateProfileDto): Observable<{ user: IAuth; token: string }> {
    return this.http.post<{ user: IAuth; token: string }>(this.apiUrl + '/auth/', auth);
  }
}
