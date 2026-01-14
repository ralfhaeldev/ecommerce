import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  constructor() {}

  /**
   * Mostrar alerta de error
   * @param message Mensaje de error
   * @param title Título opcional
   */
  error(message: string, title: string = 'Error'): void {
    this.showAlert('error', message, title);
  }

  /**
   * Mostrar alerta de advertencia
   * @param message Mensaje de advertencia
   * @param title Título opcional
   */
  warning(message: string, title: string = 'Advertencia'): void {
    this.showAlert('warning', message, title);
  }

  /**
   * Mostrar alerta de éxito
   * @param message Mensaje de éxito
   * @param title Título opcional
   */
  success(message: string, title: string = 'Éxito'): void {
    this.showAlert('success', message, title);
  }

  /**
   * Mostrar alerta de carga (bloquea hasta cerrar)
   * @param message Texto opcional
   */
  loading(message: string = 'Cargando...'): void {
    Swal.fire({
      title: message,
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  }

  /**
   * Cerrar cualquier alerta abierta
   */
  close(): void {
    Swal.close();
  }

  /**
   * Método privado para factorizar
   */
  private showAlert(
    icon: SweetAlertIcon,
    message: string,
    title: string
  ): void {
    Swal.fire({
      icon,
      title,
      html: `<p>${message}</p>`,
      showCancelButton: true,
      confirmButtonText: 'Aceptar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      background: '#fefefe',
      buttonsStyling: false, // 🔑 importante
      customClass: {
        confirmButton:
          'bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded',
        cancelButton:
          'bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded ml-2',
      },
    });
  }
}
