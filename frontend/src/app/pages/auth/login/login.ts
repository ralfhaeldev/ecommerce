import { Component, OnInit } from '@angular/core';
import { AuthServices } from '../../../services/auth';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { UsuarioService } from '../../../services/user.service';
import { IAuth } from '../../../core/model/auth.interface';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, RouterLinkActive],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private readonly router: Router,
    private auth: AuthServices,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  login() {
    if (this.form.valid) {
      const { email, password } = this.form.value;
      this.auth.login({ email, password }).subscribe((response: { user: IAuth; token: string }) => {
        console.log('Login exitoso');
        this.usuarioService.setUsuario(response.user);
        this.router.navigate(['/home/products']);
      });
    }
  }
}
