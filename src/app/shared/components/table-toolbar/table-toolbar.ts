import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table-toolbar',
  imports: [FormsModule],
  templateUrl: './table-toolbar.html',
  styleUrl: './table-toolbar.scss',
})
export class TableToolbar {
  placeholder = input('Search...');
  showExport = input(false);
  showRefresh = input(true);
  showStatus = input(false);
  search = output<string>();
  refresh = output<void>();
  export = output<void>();
  keyword = '';

  onSearch() {
    this.search.emit(this.keyword);
  }
}
