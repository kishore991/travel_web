export interface CountryPhoneRule {
  iso2: string;
  name: string;
  dialCode: string;
  exactDigits?: number;
  minDigits?: number;
  maxDigits?: number;
}

export const COUNTRY_PHONE_RULES: Record<string, CountryPhoneRule> = {
  in: {
    iso2: 'in',
    name: 'India',
    dialCode: '+91',
    exactDigits: 10
  },
  au: {
    iso2: 'au',
    name: 'Australia',
    dialCode: '+61',
    exactDigits: 9
  },
  us: {
    iso2: 'us',
    name: 'United States',
    dialCode: '+1',
    exactDigits: 10
  },
  gb: {
    iso2: 'gb',
    name: 'United Kingdom',
    dialCode: '+44',
    exactDigits: 10
  },
  ae: {
    iso2: 'ae',
    name: 'United Arab Emirates',
    dialCode: '+971',
    exactDigits: 9
  },
  ca: {
    iso2: 'ca',
    name: 'Canada',
    dialCode: '+1',
    exactDigits: 10
  },
  de: {
    iso2: 'de',
    name: 'Germany',
    dialCode: '+49',
    minDigits: 10,
    maxDigits: 11
  },
  fr: {
    iso2: 'fr',
    name: 'France',
    dialCode: '+33',
    exactDigits: 9
  },
  sg: {
    iso2: 'sg',
    name: 'Singapore',
    dialCode: '+65',
    exactDigits: 8
  }
};

export const DEFAULT_PHONE_RULE: CountryPhoneRule = {
  iso2: 'default',
  name: 'International',
  dialCode: '',
  minDigits: 7,
  maxDigits: 15
};

export function getCountryPhoneRule(iso2OrDialCode?: string | null): CountryPhoneRule {
  if (!iso2OrDialCode) {
    return DEFAULT_PHONE_RULE;
  }

  const normalized = iso2OrDialCode.trim().toLowerCase().replace('+', '');
  if (COUNTRY_PHONE_RULES[normalized]) {
    return COUNTRY_PHONE_RULES[normalized];
  }

  const matched = Object.values(COUNTRY_PHONE_RULES).find(
    (rule) => rule.iso2.toLowerCase() === normalized || rule.dialCode.replace('+', '') === normalized
  );

  return matched || DEFAULT_PHONE_RULE;
}
