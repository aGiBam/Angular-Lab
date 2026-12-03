import { Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  imports: [ButtonModule],
  selector: 'app-child-card',
  templateUrl: './child-card.html',
})
export class ChildCard {
  title = input.required<string>();
  selected = output<string>();
}
