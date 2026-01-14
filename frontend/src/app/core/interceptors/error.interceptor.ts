import { HttpInterceptorFn, HttpRequest, HttpHandler } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import Swal from 'sweetalert2';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      let title = 'Error';
      let message = 'Ocurrió un error inesperado.';

      if (error.error instanceof ErrorEvent) {
        title = 'Error de cliente';
        message = error.error.message;
      } else {
        title = `Error ${error.status}`;
        message = error.error?.message || error.message;
      }

      Swal.fire(title, message, 'error');
      return throwError(() => error);
    })
  );
};
