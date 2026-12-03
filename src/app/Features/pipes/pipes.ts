import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TruncatePipe } from '../../Shared/pipes/truncate-pipe';
import { TopicLab } from '../../Shared/topic-lab/topic-lab';

@Component({
  imports: [TruncatePipe, CurrencyPipe, DatePipe, TopicLab],
  selector: 'app-pipes',
  templateUrl: './pipes.html',
})
export class Pipes {
  searchTerm = signal('');
  items = signal([
    {
      id: 3,
      title: '3abo0d',
      description:
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut voluptate blanditiis asperiores numquam fugiat sapiente soluta quaerat voluptatibus sint quae consectetur fuga ipsam nisi iusto possimus, eius molestiae! Repellendus hic obcaecati pariatur beatae facere veritatis, itaque aliquid modi neque, velit harum praesentium dolorum ipsa enim eligendi atque distinctio asperiores magni.',
      price: '30',
      date: '2000-1-1',
    },
    {
      id: 4,
      title: 'Hamada',
      description:
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut voluptate blanditiis asperiores numquam fugiat sapiente soluta quaerat voluptatibus sint quae consectetur fuga ipsam nisi iusto possimus, eius molestiae! Repellendus hic obcaecati pariatur beatae facere veritatis, itaque aliquid modi neque, velit harum praesentium dolorum ipsa enim eligendi atque distinctio asperiores magni.',
      price: '30',
      date: '2000-1-1',
    },
    {
      id: 5,
      title: 'Pop',
      description:
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut voluptate blanditiis asperiores numquam fugiat sapiente soluta quaerat voluptatibus sint quae consectetur fuga ipsam nisi iusto possimus, eius molestiae! Repellendus hic obcaecati pariatur beatae facere veritatis, itaque aliquid modi neque, velit harum praesentium dolorum ipsa enim eligendi atque distinctio asperiores magni.',
      price: '30',
      date: '2000-1-1',
    },
    {
      title: '3abo0d',
      description:
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut voluptate blanditiis asperiores numquam fugiat sapiente soluta quaerat voluptatibus sint quae consectetur fuga ipsam nisi iusto possimus, eius molestiae! Repellendus hic obcaecati pariatur beatae facere veritatis, itaque aliquid modi neque, velit harum praesentium dolorum ipsa enim eligendi atque distinctio asperiores magni.',
      price: '30',
      date: '2000-1-1',
    },
  ]);

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }
  filteredItems = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.items().filter((item) => item.title.toLowerCase().includes(term));
  });
}
