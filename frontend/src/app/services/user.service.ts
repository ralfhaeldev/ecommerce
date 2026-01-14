import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IAuth } from '../core/model/auth.interface';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private usuarioSubject = new BehaviorSubject<IAuth | null>(null);

  usuario$ = this.usuarioSubject.asObservable();

  constructor() {
    const storedUser = localStorage.getItem('usuario');
    if (storedUser) {
      this.usuarioSubject.next(JSON.parse(storedUser));
    }
  }

  setUsuario(usuario: IAuth) {
    this.usuarioSubject.next(usuario);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  }

  clearUsuario() {
    this.usuarioSubject.next(null);
    localStorage.removeItem('usuario');
  }

  getUsuario(): IAuth | null {
    return this.usuarioSubject.value;
  }
}
