import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TooltipModule } from 'primeng/tooltip';

interface RoadmapChild {
  label: string;
  tip: string;
}

interface RoadmapNode {
  id: string;
  title: string;
  route: string;
  status: 'done' | 'next';
  tooltip: string;
  children: RoadmapChild[];
}

@Component({
  selector: 'app-roadmap',
  imports: [RouterLink, TooltipModule],
  templateUrl: './roadmap.html',
})
export class Roadmap {
  readonly nodes: RoadmapNode[] = [
    {
      id: 'components',
      title: 'Components',
      route: '/components',
      status: 'done',
      tooltip:
        'اللبنة الأساسية في Angular.\n• input() / output() للتواصل بين الأب والابن\n• <ng-content /> لتمرير HTML (Content Projection)',
      children: [
        { label: 'input() / output()', tip: 'Signal-based communication بين الأب والابن' },
        { label: 'Content Projection', tip: 'تمرير قالب حر من الأب للابن بـ <ng-content />' },
        { label: 'Templates & Control Flow', tip: '@if و @for مع track لأداء أعلى' },
      ],
    },
    {
      id: 'pipes',
      title: 'Pipes',
      route: '/pipes',
      status: 'done',
      tooltip:
        'تحويل شكل الداتا في الـ Template من غير ما تغير الأصل.\nمثال: {{ price | currency }} أو {{ text | truncate:30 }}',
      children: [
        { label: 'Built-in Pipes', tip: 'CurrencyPipe, DatePipe, UpperCasePipe...' },
        { label: 'Custom Pure Pipe', tip: 'بتشتغل أوتوماتيك لما الـ reference يتغير' },
      ],
    },
    {
      id: 'directives',
      title: 'Directives',
      route: '/directives',
      status: 'done',
      tooltip:
        'إضافة سلوك أو ستايل لعنصر موجود في الـ DOM.\nمثال: <div appHighlight="lightgreen">',
      children: [
        { label: 'Attribute Directive', tip: 'تعديل ستايل/سلوك عنصر بـ host metadata' },
        { label: 'Directive Inputs', tip: 'استقبال قيم بـ input() + alias' },
      ],
    },
    {
      id: 'routing',
      title: 'Routing',
      route: '/routing',
      status: 'next',
      tooltip:
        'التنقل بين الصفحات وحمايتها وتجهيز الداتا.\n• Guards (CanActivateFn)\n• Resolvers (ResolveFn)\n• Nested <router-outlet />',
      children: [
        { label: 'Configuration', tip: 'Routes array + loadComponent (Lazy Loading)' },
        { label: 'Guards & Resolvers', tip: 'حماية المسار وتجهيز الداتا قبل الرسم' },
        { label: 'routerLink / Active', tip: 'تنقل نسبي وتمييز اللينك النشط' },
        { label: 'Router Outlets', tip: 'عرض child routes جوه الأب' },
      ],
    },
  ];
}
