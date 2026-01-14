import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthServices } from '../../services/auth';
import { UsuarioService } from '../../services/user.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(
    private readonly authServices: AuthServices,
    private readonly usuarioService: UsuarioService,
    private readonly router: Router
  ) {}
  logout() {
    this.authServices.logout().subscribe((res) => {
      this.usuarioService.clearUsuario();
      this.router.navigate(['/auth/login']);
    });
  }
}
