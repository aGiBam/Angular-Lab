import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { Sidebar } from './Features/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, ToastModule],
  template: `
    <div class="flex h-screen overflow-hidden">
      <aside class="h-screen border-r theme-border">
        <app-sidebar></app-sidebar>
      </aside>

      <main class="flex-1 h-screen overflow-y-auto px-6 pt-3">
        <p-toast position="top-right" />
ذ
        <router-outlet />
      </main>
    </div>
  `,
})
export class App {}
