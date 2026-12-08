import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';

import {
  ModuleRegistry,
  ClientSideRowModelModule,
  PaginationModule,
  ColumnAutoSizeModule,
  ColDef,
  GridOptions,
  GridReadyEvent,
  SelectionChangedEvent,
  RowClickedEvent,
} from 'ag-grid-community';

ModuleRegistry.registerModules([ClientSideRowModelModule, PaginationModule, ColumnAutoSizeModule]);

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss',
})
export class DataTable {
  @Input() rowData: any[] = [];

  @Input() columnDefs: ColDef[] = [];

  @Input() defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    floatingFilter: true,
    resizable: true,
  };

  @Input() gridOptions: GridOptions = {};

  @Input() rowSelection: 'single' | 'multiple' = 'multiple';

  @Input() pagination = true;

  @Input() paginationPageSize = 10;

  @Input() loading = false;

  @Input() suppressRowClickSelection = false;

  @Input() paginationPageSizeSelector = [10, 20, 50, 100];

  @Input() domLayout: 'normal' | 'autoHeight' | 'print' = 'normal';

  @Input() overlayLoadingTemplate = 'Loading...';

  @Input() overlayNoRowsTemplate = 'No Records Found';

  @Output() gridReady = new EventEmitter<GridReadyEvent>();

  @Output() selectionChanged = new EventEmitter<any[]>();

  @Output() rowClicked = new EventEmitter<RowClickedEvent>();

  onGridReady(event: GridReadyEvent) {
    event.api.sizeColumnsToFit();
    this.gridReady.emit(event);
  }

  onSelectionChanged(event: SelectionChangedEvent) {
    this.selectionChanged.emit(event.api.getSelectedRows());
  }

  onRowClicked(event: RowClickedEvent) {
    this.rowClicked.emit(event);
  }
}
