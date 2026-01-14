import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IAuth } from '../../../core/model/auth.interface';
import { UsuarioService } from '../../../services/user.service';
import { UpdateAuthDto } from '../../../core/model/update-auth-dto';
import { AuthServices } from '../../../services/auth';
import { AlertService } from '../../../services/alert.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class Profile {
  form: FormGroup;
  editing = false;
  updatePassword = false;
  usuario: IAuth | null = null;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private authServices: AuthServices,
    private readonly alertService: AlertService
  ) {
    this.form = this.fb.group({
      fullName: [{ value: '', disabled: true }, Validators.required],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      actualPassword: [{ value: '', disabled: true }],
      password: [{ value: '', disabled: true }],
    });

    // cargar usuario actual
    this.usuarioService.usuario$.subscribe((u) => {
      if (u) {
        this.usuario = u;
        this.form.patchValue({
          fullName: u.fullName,
          email: u.email,
        });
      }
    });
  }

  toggleEdit() {
    this.editing = !this.editing;
    if (this.editing) {
      this.form.get('fullName')?.enable();
      this.form.get('email')?.enable();
      this.form.get('actualPassword')?.enable();
      if (this.updatePassword) {
        this.form.get('password')?.enable();
      }
    } else {
      this.form.get('fullName')?.disable();
      this.form.get('email')?.disable();
      this.form.get('actualPassword')?.disable();
      this.form.get('password')?.disable();
    }
  }

  toggleUpdatePassword() {
    this.updatePassword = !this.updatePassword;
    if (this.editing && this.updatePassword) {
      this.form.get('password')?.enable();
    } else {
      this.form.get('password')?.disable();
    }
  }
  getUpdatedFields() {
    const changes: any = {};
    const formValue = this.form.value;

    for (const key of Object.keys(formValue)) {
      const control = this.form.get(key);
      if (control?.dirty && formValue[key] !== (this.usuario as any)[key]) {
        changes[key] = formValue[key];
      }
    }

    return changes;
  }

  guardar() {
    if (!this.usuario) return;

    const updatedUsuario: UpdateAuthDto = {
      ...this.getUpdatedFields(),
    };

    // aquí podrías validar la contraseña si se actualiza
    if (this.updatePassword) {
      const current = this.form.value.actualPassword;
      const nueva = this.form.value.password;
      console.log('Actualizar contraseña:', { current, nueva });
    }
    this.alertService.loading();
    this.authServices.update(updatedUsuario, this.usuario.id).subscribe((res: IAuth) => {
      this.usuarioService.setUsuario(res);
      this.alertService.success('Registro actualizado');
    });
    this.toggleEdit(); // deshabilitar edición
  }
}
