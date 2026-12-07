export interface AppFeatureFlags {
  enableChat: boolean;
  enablePayments: boolean;
  enableNotifications: boolean;
}

export interface AppRuntimeConfig {
  companyName: string;
  apiBaseUrl: string;
  defaultLanguage: string;
  theme: string;
  features: AppFeatureFlags;
}

export const DEFAULT_APP_CONFIG: AppRuntimeConfig = {
  companyName: 'Angular Core Lab (Fallback)',
  apiBaseUrl: 'https://fallback-api.example.com',
  defaultLanguage: 'en',
  theme: 'default',
  features: {
    enableChat: false,
    enablePayments: false,
    enableNotifications: true,
  },
};

export interface ConfigValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateAppConfig(value: unknown): ConfigValidationResult {
  const errors: string[] = [];

  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return { valid: false, errors: ['Root config must be a non-null JSON object.'] };
  }

  const record = value as Record<string, unknown>;

  if (typeof record['companyName'] !== 'string' || record['companyName'].trim() === '') {
    errors.push('companyName must be a non-empty string.');
  }
  if (typeof record['apiBaseUrl'] !== 'string' || record['apiBaseUrl'].trim() === '') {
    errors.push('apiBaseUrl must be a non-empty string.');
  }
  if (typeof record['defaultLanguage'] !== 'string' || record['defaultLanguage'].trim() === '') {
    errors.push('defaultLanguage must be a non-empty string.');
  }
  if (typeof record['theme'] !== 'string' || record['theme'].trim() === '') {
    errors.push('theme must be a non-empty string.');
  }

  const features = record['features'];
  if (typeof features !== 'object' || features === null || Array.isArray(features)) {
    errors.push('features must be an object.');
  } else {
    const featRecord = features as Record<string, unknown>;
    if (typeof featRecord['enableChat'] !== 'boolean') {
      errors.push('features.enableChat must be a boolean.');
    }
    if (typeof featRecord['enablePayments'] !== 'boolean') {
      errors.push('features.enablePayments must be a boolean.');
    }
    if (typeof featRecord['enableNotifications'] !== 'boolean') {
      errors.push('features.enableNotifications must be a boolean.');
    }
  }

  return { valid: errors.length === 0, errors };
}

export function isAppRuntimeConfig(value: unknown): value is AppRuntimeConfig {
  return validateAppConfig(value).valid;
}
