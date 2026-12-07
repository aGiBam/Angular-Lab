import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuGroup } from './models/index';
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  collapsed = signal(false);
  openSection = signal<string | null>(null);
  readonly menuGroups: MenuGroup[] = [
    {
      id: 'pipes',
      label: 'Pipes',
      items: [{ label: 'Pipes Demo', route: '/pipes' }],
    },
    {
      id: 'directives',
      label: 'Directives',
      items: [{ label: 'Directives Demo', route: '/directives' }],
    },
    {
      id: 'components',
      label: 'Components',
      items: [{ label: 'Components Demo', route: '/components' }],
    },
    {
      id: 'routing',
      label: 'Routing',
      items: [
        { label: 'Routing Lab', route: '/routing' },
        { label: 'Routing Playground', route: '/routing-lab' },
      ],
    },
    {
      id: 'notes',
      label: 'Notes',
      items: [{ label: 'Meeting Notes', route: '/meeting-notes' }],
    },
  ];

  toggleSidebar() {
    this.collapsed.update((value) => !value);
  }

  toggleSection(id: string) {
    this.openSection.update((current) => (current === id ? null : id));
  }
}
