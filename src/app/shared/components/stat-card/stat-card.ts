import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stat-card',
  imports: [CommonModule, MatIconModule],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss',
  standalone: true,
})
export class StatCard {
  title = input.required<string>();
  value = input.required<string | number>();
  icon = input.required<string>();
  subtitle = input<string>('');
}
