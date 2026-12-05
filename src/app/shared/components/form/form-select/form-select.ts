import { Component, forwardRef, input } from '@angular/core';

import { CommonModule } from '@angular/common';

import { NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

import { BaseControlValueAccessor } from '../../../base/base-control-value-accessor';
import { SelectOption } from '../../../../core/models/select-option.model';

@Component({
  selector: 'app-form-select',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './form-select.html',
  styleUrl: './form-select.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormSelect),
      multi: true,
    },
  ],
})
export class FormSelect extends BaseControlValueAccessor<string | number> {
  label = input.required<string>();
  placeholder = input('select');
  options = input<SelectOption[]>([]);

  onSelectionChange(value: string | number) {
    this.value = value;
    this.onChange(value);
  }
}
