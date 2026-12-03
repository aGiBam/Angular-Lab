import { Component } from '@angular/core';
import { Bind } from 'primeng/bind';
import { ButtonModule } from 'primeng/button';
import { Highlight } from '../../Shared/directives/highlight';

@Component({
  imports: [Highlight, ButtonModule, Bind],
  selector: 'app-diretives',
  templateUrl: './diretives.html',
})
export class Diretives {}
