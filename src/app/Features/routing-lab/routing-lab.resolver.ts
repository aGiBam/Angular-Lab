import { ResolveFn } from '@angular/router';

export const routingLabResolver: ResolveFn<string> = (route) => {
  const id = route.paramMap.get('id') ?? 'unknown';
  return `Resolved info for item #${id} (loaded before component rendered)`;
};
