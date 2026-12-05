import { Component, input, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { BaseControlValueAccessor } from '../../../base/base-control-value-accessor';

@Component({
  selector: 'app-form-field',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormField),
      multi: true,
    },
  ],
})
export class FormField extends BaseControlValueAccessor<string> {
  label = input.required<string>();
  placeholder = input('');
  type = input('text');
  required = input(false);
  readonly = input(false);
  hint = input('');
  prefixIcon = input('');
  suffixIcon = input('');
  showPasswordToggle = input(true);
  clearable = input(false);
  maxLength = input<number>();
  counter = input(false);
  hidePassword = true;

  get inputType(): string {
    if (this.type() !== 'password') {
      return this.type();
    }
    return this.hidePassword ? 'password' : 'text';
  }

  togglePassword() {
    this.hidePassword = !this.hidePassword;
  }

  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.onChange(this.value);
  }

  onBlur() {
    this.onTouched();
  }
}
