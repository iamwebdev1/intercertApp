import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

interface Country {
  code: string;
  name: string;
  isoCode: string;
  flag: string;
  digits: number;
}

@Component({
  selector: 'app-country-selector',
  template: `
    <select class="form-select country-code" 
            [ngModel]="value"
            (ngModelChange)="onChange($event)">
      <option value="" disabled>Country Code</option>
      <option *ngFor="let country of countries" 
              [value]="country.code">
        {{ getFlagEmoji(country.isoCode) }} {{ country.name }} ({{ country.code }})
      </option>
    </select>
  `,
  styles: [`
    .country-code {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Color Emoji", sans-serif;
      font-size: 16px;
      line-height: 1.5;
      padding: 8px 12px;
      border: 1px solid #ccc;
      border-radius: 4px;
      width: 100%;
      background-color: white;
    }
    option {
      font-size: 16px;
      padding: 8px;
    }
  `],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CountrySelectorComponent),
      multi: true
    }
  ]
})
export class CountrySelectorComponent implements ControlValueAccessor {
  @Input() countries: Country[] = [];
  @Output() countryChange = new EventEmitter<Country>();
  value: string = '';

  getFlagEmoji(isoCode: string): string {
    if (!isoCode) return '';
    const codePoints = isoCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  }

  onChange = (value: any) => {};
  onTouched = () => {};

  writeValue(value: string): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = (value: string) => {
      fn(value);
      const country = this.countries.find(c => c.code === value);
      if (country) {
        this.countryChange.emit(country);
      }
    };
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
} 