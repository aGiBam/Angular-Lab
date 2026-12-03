import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.backgroundColor]': 'isHovered() ? color() : "transparent"'
  }
})
export class Highlight {
  color = input('red', { alias: 'appHighlight' });
  isHovered = signal(false);
}
