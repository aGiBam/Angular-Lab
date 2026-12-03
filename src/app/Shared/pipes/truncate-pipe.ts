import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined | number, limit: number = 30): string {
    if (!value) {
      return '';
    }
    return value.toString().length <= limit ? value.toString() : value.toString().slice(0, limit) + '...';
  }
}
