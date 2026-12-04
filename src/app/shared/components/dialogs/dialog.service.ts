import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialog } from './confirmation-dialog/confirmation-dialog';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  private dialog = inject(MatDialog);

  confirm(title: string, message: string, confirmButton = 'Delete') {
    return this.dialog
      .open(ConfirmationDialog, {
        width: '420px',
        disableClose: true,
        data: {
          title,
          message,
          confirmButton,
        },
      })
      .afterClosed();
  }
}
