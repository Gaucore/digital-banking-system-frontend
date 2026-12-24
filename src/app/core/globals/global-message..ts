import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class GlobalMessage {
  private swal = Swal.mixin({
    buttonsStyling: false,
    heightAuto: false,
    reverseButtons: true,
    backdrop: 'rgba(20, 24, 45, 0.48)',
    customClass: {
      popup: 'app-popup',
      title: 'app-popup-title',
      htmlContainer: 'app-popup-text',
      confirmButton: 'app-btn app-btn-primary',
      cancelButton: 'app-btn app-btn-outline',
    },
  });

  Show_error(error: string) {
    return this.swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: error,
      confirmButtonText: 'OK',
    });
  }

  Show_message(message: string) {
    return this.swal.fire({
      icon: 'info',
      title: 'Information',
      text: message,
      confirmButtonText: 'Got it',
    });
  }

  Show_successmessage(message: string) {
    return this.swal.fire({
      icon: 'success',
      title: 'Success!',
      text: message,
      confirmButtonText: 'Continue',
    });
  }

  Show_message_html(message: string) {
    return this.swal.fire({
      icon: 'info',
      title: 'Information',
      html: message,
      confirmButtonText: 'OK',
    });
  }

  Show_confirm(message: string): Promise<boolean> {
    return this.swal
      .fire({
        icon: 'warning',
        title: 'Are you sure?',
        text: message,
        showCancelButton: true,
        confirmButtonText: 'Yes, Continue',
        cancelButtonText: 'Cancel',
      })
      .then((result) => result.isConfirmed);
  }
}
