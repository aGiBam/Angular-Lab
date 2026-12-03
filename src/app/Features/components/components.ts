import { Component, signal } from '@angular/core';
import { ChildCard } from './child-card/child-card';

@Component({
  imports: [ChildCard],
  selector: 'app-components',
  templateUrl: './components.html',
})
export class Components {
  selectedTitle = signal('');
  onSelect(title: string) {
    this.selectedTitle.set(title);
  }
}
