import {
  Component,
  forwardRef,
  input,
  output,
  signal,
  computed,
  HostListener,
  inject,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  Validator,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import {
  NgxIntlTelInputModule,
  CountryISO,
  SearchCountryField,
  PhoneNumberFormat,
  ChangeData
} from 'ngx-intl-tel-input';
import { CountryPhoneRule, getCountryPhoneRule } from '../../../core/constants';
import { validatePhoneNumber, getPhoneErrorMessage } from '../../../core/utils/phone-validator.util';

@Component({
  selector: 'app-phone-input',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxIntlTelInputModule],
  templateUrl: './common-phone-input.component.html',
  styleUrl: './common-phone-input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CommonPhoneInputComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => CommonPhoneInputComponent),
      multi: true
    }
  ]
})
export class CommonPhoneInputComponent implements ControlValueAccessor, Validator {
  cssClass = input<string>('w-full intl-tel-input-custom');
  wrapperClass = input<string>('');
  preferredCountries = input<CountryISO[]>([
    CountryISO.UnitedStates,
    CountryISO.UnitedKingdom,
    CountryISO.India,
    CountryISO.Australia,
    CountryISO.UnitedArabEmirates
  ]);
  enableAutoCountrySelect = input<boolean>(true);
  enablePlaceholder = input<boolean>(true);
  searchCountryFlag = input<boolean>(true);
  searchCountryField = input<SearchCountryField[]>([SearchCountryField.Iso2, SearchCountryField.Name]);
  selectFirstCountry = input<boolean>(false);
  selectedCountryISO = input<CountryISO>(CountryISO.UnitedStates);
  maxLength = input<number>(15);
  phoneValidation = input<boolean>(true);
  separateDialCode = input<boolean>(true);
  numberFormat = input<PhoneNumberFormat>(PhoneNumberFormat.International);
  name = input<string>('phone');
  inputId = input<string>('');
  disabled = input<boolean>(false);
  valueFormat = input<'string' | 'object' | 'e164'>('string');
  showError = input<boolean>(true);

  phoneChange = output<string | ChangeData | null>();
  countryChange = output<CountryPhoneRule>();

  value = signal<ChangeData | string | null>(null);
  formControl = signal<AbstractControl | null>(null);
  currentCountry = signal<CountryPhoneRule>(getCountryPhoneRule(CountryISO.UnitedStates));
  dynamicMaxLength = computed(() => this.currentCountry().exactDigits || this.maxLength());

  private el = inject(ElementRef);
  private formDisabled = signal<boolean>(false);
  effectiveDisabled = computed(() => this.disabled() || this.formDisabled());

  isInvalid = computed(() => {
    const ctrl = this.formControl();
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  });

  errorMessage = computed(() => {
    if (!this.isInvalid()) {
      return '';
    }
    return getPhoneErrorMessage(this.formControl());
  });

  onChange: (val: string | ChangeData | null) => void = () => {};
  onTouched: () => void = () => {};
  onValidatorChange: () => void = () => {};

  @HostListener('keydown', ['$event'])
  onHostKeyDown(event: KeyboardEvent): void {
    const target = event.target as HTMLInputElement;
    if (target && target.tagName === 'INPUT' && target.getAttribute('type') === 'tel') {
      const allowedKeys = [
        'Backspace',
        'Delete',
        'Tab',
        'Escape',
        'Enter',
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Home',
        'End'
      ];
      if (allowedKeys.includes(event.key) || event.ctrlKey || event.metaKey) {
        return;
      }
      if (!/^\d$/.test(event.key)) {
        event.preventDefault();
        return;
      }

      const max = this.dynamicMaxLength();
      const currentDigits = (target.value || '').replace(/\D/g, '');
      const hasSelection = (target.selectionStart ?? 0) !== (target.selectionEnd ?? 0);
      if (!hasSelection && max && currentDigits.length >= max) {
        event.preventDefault();
      }
    }
  }

  @HostListener('input', ['$event'])
  onHostInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target && target.tagName === 'INPUT' && target.getAttribute('type') === 'tel') {
      const max = this.dynamicMaxLength();
      let digitsOnly = (target.value || '').replace(/\D/g, '');
      if (max && digitsOnly.length > max) {
        digitsOnly = digitsOnly.slice(0, max);
      }
      if (target.value !== digitsOnly) {
        target.value = digitsOnly;
        target.dispatchEvent(new Event('input'));
      }
    }
  }

  writeValue(val: string | ChangeData | null): void {
    this.value.set(val);
    if (val && typeof val === 'object' && val.countryCode) {
      this.currentCountry.set(getCountryPhoneRule(val.countryCode));
    }
  }

  registerOnChange(fn: (val: string | ChangeData | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }

  onValueChange(val: ChangeData | string | null): void {
    this.value.set(val);
    let emittedVal: string | ChangeData | null = val;

    if (val && typeof val === 'object') {
      if (val.countryCode) {
        this.currentCountry.set(getCountryPhoneRule(val.countryCode));
      }
      if (this.valueFormat() === 'string') {
        emittedVal = val.internationalNumber || val.e164Number || val.number || '';
      } else if (this.valueFormat() === 'e164') {
        emittedVal = val.e164Number || val.internationalNumber || val.number || '';
      }
    }

    this.onChange(emittedVal);
    this.onTouched();
    this.phoneChange.emit(emittedVal);
    this.onValidatorChange();
  }

  onCountrySelect(event: unknown): void {
    const country = event as { iso2?: string; dialCode?: string; name?: string };
    const rule = getCountryPhoneRule(country?.iso2 || country?.dialCode);
    this.currentCountry.set(rule);
    this.countryChange.emit(rule);
    this.onValidatorChange();

    const max = this.dynamicMaxLength();
    const inputEl = this.el.nativeElement.querySelector('input[type="tel"]') as HTMLInputElement;
    if (inputEl) {
      if (max) {
        inputEl.setAttribute('maxlength', String(max));
      }
      let digitsOnly = (inputEl.value || '').replace(/\D/g, '');
      if (max && digitsOnly.length > max) {
        inputEl.value = digitsOnly.slice(0, max);
        inputEl.dispatchEvent(new Event('input'));
      }
    }
  }

  validate(control: AbstractControl): ValidationErrors | null {
    this.formControl.set(control);
    return validatePhoneNumber(this.value() || control.value, this.currentCountry());
  }
}
