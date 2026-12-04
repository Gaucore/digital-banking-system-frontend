import { Component, input, output } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import {
  ColDef,
  GridReadyEvent,
  RowClickedEvent
} from 'ag-grid-community';

@Component({
  selector: 'app-data-table',
  imports: [AgGridAngular],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss',
  standalone:true
})
export class DataTable {

  rowData=input<any[]>([]);
  
  columnDefs=input.required<ColDef[]>();
  
  loading=input(false);
  
  rowClicked=output<RowClickedEvent>();
  
  onGridReady(event:GridReadyEvent){
    event.api.sizeColumnsToFit();
  }

  onRowClicked(event: RowClickedEvent) {
    this.rowClicked.emit(event);
  }

}
