import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IAuth } from '../../../core/model/auth.interface';
import { UsuarioService } from '../../../services/user.service';
import { UpdateAuthDto } from '../../../core/model/update-auth-dto';
import { AuthServices } from '../../../services/auth';
import { AlertService } from '../../../services/alert.service';
import { CreateProfileDto } from '../../../core/model/create-profile.dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-profile.html',
  styleUrls: ['./create-profile.css'],
})
export class CreateProfile {
  form: FormGroup;
  editing = false;
  updatePassword = false;
  usuario: IAuth | null = null;

  constructor(
    private fb: FormBuilder,
    private readonly router: Router,
    private authServices: AuthServices,
    private readonly alertService: AlertService
  ) {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,12}$/),
        ],
      ],
    });
  }

  guardar() {
    const { fullName, email, password } = this.form.getRawValue();
    const createUser: CreateProfileDto = {
      fullName,
      email,
      password,
    };

    this.alertService.loading();
    this.authServices.create(createUser).subscribe((response: { user: IAuth; token: string }) => {
      this.alertService.success('Usuario creado');
      setTimeout(() => {
        this.router.navigate(['/auth/login']);
      }, 400);
    });
  }
}
