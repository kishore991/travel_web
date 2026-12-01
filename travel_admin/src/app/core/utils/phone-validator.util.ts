import { AbstractControl, ValidationErrors } from '@angular/forms';
import { ChangeData } from 'ngx-intl-tel-input';
import { CountryPhoneRule } from '../constants/phone-validation.const';

export interface PhoneValidationDetails {
  required?: boolean;
  phoneLength?: {
    required: number;
    actual: number;
    country: string;
    dialCode: string;
  };
  minDigits?: {
    required: number;
    actual: number;
    country: string;
  };
  maxDigits?: {
    required: number;
    actual: number;
    country: string;
  };
  numericOnly?: boolean;
}

export function extractSubscriberDigits(
  value: ChangeData | string | null | undefined,
  rule?: CountryPhoneRule
): string {
  if (!value) {
    return '';
  }

  let raw = '';
  const dialCodeDigits = (rule?.dialCode || '').replace(/\D/g, '');

  if (typeof value === 'object' && value) {
    if (value.e164Number) {
      const e164Digits = value.e164Number.replace(/\D/g, '');
      const objDial = (value.dialCode || '').replace(/\D/g, '') || dialCodeDigits;
      if (objDial && e164Digits.startsWith(objDial)) {
        raw = e164Digits.slice(objDial.length);
      }
    }

    if (!raw && value.number) {
      raw = value.number.replace(/\D/g, '');
    }

    if (!raw && value.internationalNumber) {
      const intlDigits = value.internationalNumber.replace(/\D/g, '');
      const objDial = (value.dialCode || '').replace(/\D/g, '') || dialCodeDigits;
      if (objDial && intlDigits.startsWith(objDial)) {
        raw = intlDigits.slice(objDial.length);
      } else {
        raw = intlDigits;
      }
    }

    if (!raw && value.nationalNumber) {
      raw = value.nationalNumber.replace(/\D/g, '');
    }
  } else if (typeof value === 'string') {
    raw = value.replace(/\D/g, '');
    if (dialCodeDigits && raw.startsWith(dialCodeDigits) && raw.length > dialCodeDigits.length) {
      raw = raw.slice(dialCodeDigits.length);
    }
  }

  if (rule?.exactDigits && raw.length === rule.exactDigits + 1 && raw.startsWith('0')) {
    raw = raw.slice(1);
  }

  return raw;
}

export function validatePhoneNumber(
  value: ChangeData | string | null | undefined,
  rule: CountryPhoneRule
): ValidationErrors | null {
  if (!value) {
    return { required: true };
  }

  const rawStr = typeof value === 'object'
    ? (value.number || value.nationalNumber || '')
    : value;

  if (typeof rawStr === 'string' && /[^\d\s\+\-\(\)]/.test(rawStr)) {
    return { numericOnly: true };
  }

  const digits = extractSubscriberDigits(value, rule);

  if (!digits || digits.length === 0) {
    return { required: true };
  }

  if (rule.exactDigits !== undefined && digits.length !== rule.exactDigits) {
    return {
      phoneLength: {
        required: rule.exactDigits,
        actual: digits.length,
        country: rule.name,
        dialCode: rule.dialCode
      }
    };
  }

  if (rule.minDigits !== undefined && digits.length < rule.minDigits) {
    return {
      minDigits: {
        required: rule.minDigits,
        actual: digits.length,
        country: rule.name
      }
    };
  }

  if (rule.maxDigits !== undefined && digits.length > rule.maxDigits) {
    return {
      maxDigits: {
        required: rule.maxDigits,
        actual: digits.length,
        country: rule.name
      }
    };
  }

  return null;
}

export function getPhoneErrorMessage(ctrl: AbstractControl | null): string {
  if (!ctrl || !ctrl.errors) {
    return '';
  }

  if (ctrl.hasError('required')) {
    return 'Phone number is required.';
  }
  if (ctrl.hasError('numericOnly')) {
    return 'Phone number must contain only numeric digits.';
  }
  if (ctrl.hasError('phoneLength')) {
    const err = ctrl.getError('phoneLength');
    return `Phone number must be exactly ${err.required} digits for ${err.country} (${err.dialCode}).`;
  }
  if (ctrl.hasError('minDigits')) {
    const err = ctrl.getError('minDigits');
    return `Phone number must be at least ${err.required} digits for ${err.country}.`;
  }
  if (ctrl.hasError('maxDigits')) {
    const err = ctrl.getError('maxDigits');
    return `Phone number cannot exceed ${err.required} digits for ${err.country}.`;
  }
  return 'Please enter a valid phone number.';
}
