import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './Features/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  template: `
    <div class="flex h-screen overflow-hidden">
      <aside class="h-screen border-r theme-border">
        <app-sidebar></app-sidebar>
      </aside>

      <main class="flex-1 h-screen overflow-y-auto px-6 pt-3">
        <router-outlet />
      </main>
    </div>
  `,
})
export class App {}
