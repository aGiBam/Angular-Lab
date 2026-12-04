import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Highlight } from '../../Shared/directives/highlight';

@Component({
  imports: [Highlight, ButtonModule],
  selector: 'app-diretives',
  templateUrl: './diretives.html',
})
export class Diretives {}
