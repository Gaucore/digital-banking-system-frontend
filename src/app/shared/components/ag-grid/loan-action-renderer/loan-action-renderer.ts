import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-loan-action-renderer',
  imports: [],
  templateUrl: './loan-action-renderer.html',
  styleUrl: './loan-action-renderer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoanActionRenderer implements ICellRendererAngularComp {
  params: any;

  agInit(params: any): void {
    this.params = params;
  }

  refresh(): boolean {
    return false;
  }

  approve() {
    this.params.onApprove?.(this.params.data);
  }

  reject() {
    this.params.onReject?.(this.params.data);
  }

  disburse() {
    this.params.onDisburse?.(this.params.data);
  }

  closeLoan() {
    this.params.onClose?.(this.params.data);
  }

  view() {
    this.params.onView?.(this.params.data);
  }
}
