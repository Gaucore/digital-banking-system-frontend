import { NgClass } from '@angular/common';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  imports: [NgClass],
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.scss',
})
export class StatusBadge {
  status = input.required<string>();
  badgeClass = computed(() => {
    switch (this.status().toUpperCase()) {
      case 'ACTIVE':
        return 'success';

      case 'APPROVED':
        return 'success';

      case 'PENDING':
        return 'warning';

      case 'INACTIVE':
        return 'danger';

      case 'REJECTED':
        return 'danger';

      case 'CLOSED':
        return 'secondary';

      default:
        return 'info';
    }
  });
}
