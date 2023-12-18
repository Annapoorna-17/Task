// app-pagination.component.ts

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-pagination',
  template: `
    <div class="pagination">
      <button *ngFor="let page of pages" (click)="changePage(page)">
        {{ page }}
      </button>
    </div>
  `,
  styles: [
    `
      .pagination {
        display: flex;
        gap: 5px;
      }
    `,
  ],
})
export class PaginationComponent {
  @Input() currentPage: number = 1;
  @Input() itemsPerPage: number = 10;
  @Input() totalItems: number = 0;
  @Output() pageChange = new EventEmitter<number>();

  get pages(): number[] {
    const pageCount = Math.ceil(this.totalItems / this.itemsPerPage);
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  changePage(page: number): void {
    this.pageChange.emit(page);
  }
}
