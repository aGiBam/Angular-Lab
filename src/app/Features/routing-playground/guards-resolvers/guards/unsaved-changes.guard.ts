import { CanDeactivateFn } from '@angular/router';

export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  // TODO: Check component.hasUnsavedChanges().
  // If true, prompt the user (e.g., confirm('You have unsaved changes. Leave anyway?')) and return the result.
  void component;

  return true;
};
