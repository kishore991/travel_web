import {
  Component,
  input,
  output,
  contentChildren,
  contentChild,
  viewChild,
  TemplateRef,
  signal,
  computed,
  linkedSignal,
  inject
} from '@angular/core';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Table, TableModule, TableRowSelectEvent, TableRowUnSelectEvent, TablePageEvent, TableFilterEvent } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { TableColumn } from './common-table.model';
import { TableColumnDirective, TableEmptyDirective, TableRowDirective, TableCaptionDirective } from './common-table.directives';
import { NoDataFoundComponent } from '../no-data-found/no-data-found.component';

@Component({
  selector: 'app-common-table, app-table',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    TagModule,
    ButtonModule,
    TooltipModule,
    CurrencyPipe,
    DecimalPipe,
    NoDataFoundComponent
  ],
  templateUrl: './common-table.component.html',
  styleUrl: './common-table.component.scss'
})
export class CommonTableComponent<T = Record<string, unknown>> {
  private router = inject(Router);

  dataSource = input<T[] | null>(null);
  data = input<T[]>([]);
  searchQuery = input<string>('');
  searchFields = input<string[]>([]);

  effectiveData = computed<T[]>(() => {
    const src = this.dataSource();
    const raw = (src !== null && src !== undefined) ? src : (this.data() || []);
    const query = this.searchQuery()?.trim().toLowerCase();
    if (!query) {
      return raw;
    }
    const fields = this.searchFields();
    return raw.filter(item => {
      if (!item || typeof item !== 'object') return false;
      const rec = item as Record<string, unknown>;
      if (fields.length > 0) {
        return fields.some(f => String(rec[f] ?? '').toLowerCase().includes(query));
      }
      return Object.values(rec).some(val => 
        val !== null && val !== undefined && typeof val !== 'object' && String(val).toLowerCase().includes(query)
      );
    });
  });

  displayedColumns = input<string[] | TableColumn[] | null>(null);
  columns = input<TableColumn[]>([]);

  effectiveColumns = computed<TableColumn[]>(() => {
    const disp = this.displayedColumns();
    if (disp && disp.length > 0) {
      if (typeof disp[0] === 'string') {
        return (disp as string[])
          .filter(col => col !== 'action' && col !== 'actions')
          .map(col => ({
            field: col,
            header: this.formatHeader(col),
            sortable: true
          }));
      }
      return (disp as TableColumn[]).filter(c => c.field !== 'action' && c.field !== 'actions');
    }
    return this.columns() || [];
  });

  recordsLengthInput = input<number | null>(null);
  currentPageInput = input<number>(1);
  pageSizeInput = input<number>(10);

  action = input<number | Set<number> | null>(null);
  actionMode = input<'emit' | 'navigate'>('emit');
  showStatusAction = input<boolean>(false);

  loading = input<boolean>(false);
  paginator = input<boolean>(true);
  rows = input<number>(10);
  rowsPerPageOptions = input<number[]>([5, 10, 20, 50]);

  currentRows = linkedSignal(() => this.pageSizeInput() || this.rows());

  effectiveRowsPerPageOptions = computed<number[]>(() => {
    const raw = this.rowsPerPageOptions();
    const current = this.currentRows();
    const set = new Set<number>(raw && raw.length > 0 ? raw : [5, 10, 20, 50]);
    if (current) {
      set.add(current);
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  globalFilterFields = input<string[]>([]);
  styleClass = input<string>('p-datatable-sm p-datatable-striped');
  emptyIcon = input<string>('pi pi-inbox');
  emptyTitle = input<string>('No records found');
  emptyMessage = input<string>('Try adjusting your search criteria or create a new record.');
  showActions = input<boolean>(false);
  actionColWidth = input<string>('120px');
  actionsHeader = input<string>('Actions');
  sortField = input<string>('');
  sortOrder = input<number>(1);
  dataKey = input<string>('id');
  rowHover = input<boolean>(true);
  rowClass = input<((item: T) => string) | string | undefined>(undefined);

  columnDirectives = contentChildren(TableColumnDirective);
  emptyDirective = contentChild(TableEmptyDirective);
  rowDirective = contentChild(TableRowDirective);
  captionDirective = contentChild(TableCaptionDirective);

  table = viewChild<Table>('dt');

  pageOutput = output<{ pageNumber: number; pageSize: number }>();
  editOutput = output<T>();
  viewOutput = output<T>();
  deleteUserOutput = output<T>();
  statusOutput = output<T>();
  searchOutput = output<{ search: string }>();

  rowClick = output<T>();
  rowSelect = output<T>();
  rowUnselect = output<T>();
  sort = output<unknown>();
  page = output<unknown>();
  filter = output<unknown>();

  filteredValue = signal<T[] | null>(null);

  hasData = computed<boolean>(() => {
    const currentData = this.effectiveData();
    if (!currentData || currentData.length === 0) {
      return false;
    }
    const filtered = this.filteredValue();
    if (filtered !== null && filtered.length === 0) {
      return false;
    }
    return true;
  });

  hasActionColumn = computed<boolean>(() => {
    const disp = this.displayedColumns();
    const hasActionInDisplayed = Array.isArray(disp) && disp.some(c => typeof c === 'string' ? (c === 'action' || c === 'actions') : (c.field === 'action' || c.field === 'actions'));
    return hasActionInDisplayed || this.action() !== null || this.showActions() || !!this.getTemplateForColumn('actions');
  });

  totalColumnsCount = computed<number>(() => {
    return this.effectiveColumns().length + (this.hasActionColumn() ? 1 : 0);
  });

  showPaginator = computed<boolean>(() => {
    const total = this.recordsLengthInput();
    if (total !== null && total !== undefined) {
      return total > 0;
    }
    return this.paginator() && this.hasData();
  });

  totalRecords = computed<number>(() => {
    if (this.searchQuery()?.trim()) {
      return this.effectiveData().length;
    }
    const total = this.recordsLengthInput();
    if (total !== null && total !== undefined) {
      return total;
    }
    return this.effectiveData().length;
  });

  firstRecordIndex = computed<number>(() => {
    return (this.currentPageInput() - 1) * this.currentRows();
  });

  isActionAllowed(val: number): boolean {
    const act = this.action();
    if (act === null || act === undefined) {
      return true;
    }
    if (act === 4) {
      return true;
    }
    if (typeof act === 'number') {
      return act === val;
    }
    if (act instanceof Set) {
      return act.has(val) || act.has(4);
    }
    return false;
  }

  onView(item: T): void {
    if (this.actionMode() === 'emit') {
      this.viewOutput.emit(item);
    } else {
      const rec = item as Record<string, unknown>;
      const id = rec?.['id'] || rec?.['_id'];
      if (id) {
        const base = this.router.url.split('?')[0].split('#')[0].replace(/\/(view|edit)\/[^/]+$/, '');
        this.router.navigateByUrl(`${base}/view/${id}`);
      }
    }
  }

  onEdit(item: T): void {
    if (this.actionMode() === 'emit') {
      this.editOutput.emit(item);
    } else {
      const rec = item as Record<string, unknown>;
      const id = rec?.['id'] || rec?.['_id'];
      if (id) {
        const base = this.router.url.split('?')[0].split('#')[0].replace(/\/(view|edit)\/[^/]+$/, '');
        this.router.navigateByUrl(`${base}/edit/${id}`);
      }
    }
  }

  onDelete(item: T): void {
    this.deleteUserOutput.emit(item);
  }

  onRowSelectEvent(event: TableRowSelectEvent<T>): void {
    if (event?.data) {
      const selected = Array.isArray(event.data) ? event.data[0] : event.data;
      if (selected) {
        this.rowSelect.emit(selected);
      }
    }
  }

  onRowUnselectEvent(event: TableRowUnSelectEvent<T>): void {
    if (event?.data) {
      const unselected = Array.isArray(event.data) ? event.data[0] : event.data;
      if (unselected) {
        this.rowUnselect.emit(unselected);
      }
    }
  }

  onStatusToggle(item: T): void {
    this.statusOutput.emit(item);
  }

  getTemplateForColumn(columnName: string): TemplateRef<unknown> | null {
    const match = this.columnDirectives().find(def => def.name() === columnName);
    return match ? match.templateRef : null;
  }

  getSeverity(
    col: TableColumn,
    value: unknown,
    item: T
  ): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    if (col.badgeSeverity) {
      return col.badgeSeverity(value, item);
    }
    const val = String(value || '').toLowerCase();
    if (['active', 'confirmed', 'completed', 'approved', 'success', 'published'].includes(val)) return 'success';
    if (['pending', 'in progress', 'processing'].includes(val)) return 'warn';
    if (['inactive', 'cancelled', 'rejected', 'declined', 'failed', 'suspended', 'danger', 'draft'].includes(val)) return 'secondary';
    if (['info', 'new'].includes(val)) return 'info';
    return 'secondary';
  }

  filterGlobal(value: string | Event | unknown, matchMode: string = 'contains'): void {
    let strVal = '';
    if (typeof value === 'string') {
      strVal = value;
    } else if (value && typeof value === 'object' && 'target' in value) {
      const target = (value as { target?: { value?: unknown } }).target;
      strVal = String(target?.value ?? '');
    } else if (value !== null && value !== undefined) {
      strVal = String(value);
    }
    const t = this.table();
    if (t) {
      t.filterGlobal(strVal, matchMode);
      if (!strVal) {
        this.filteredValue.set(null);
      }
    }
  }

  handleFilter(event: TableFilterEvent | { filteredValue?: unknown }): void {
    const list = Array.isArray(event?.filteredValue) ? (event.filteredValue as T[]) : null;
    this.filteredValue.set(list);
    this.filter.emit(event);
  }

  handlePage(event: TablePageEvent | { rows?: number; first?: number }): void {
    const rows = event?.rows ?? this.currentRows();
    const currentPage = Math.floor((event?.first ?? 0) / rows) + 1;
    this.currentRows.set(rows);
    this.pageOutput.emit({
      pageNumber: currentPage,
      pageSize: rows
    });
    this.page.emit(event);
  }

  onPage(event: TablePageEvent | { rows?: number; first?: number }): void {
    this.handlePage(event);
  }

  getRowClass(item: T): string {
    const rc = this.rowClass();
    if (typeof rc === 'function') {
      return rc(item);
    }
    return typeof rc === 'string' ? rc : '';
  }

  handleRowClick(item: T, event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (target && target.closest('button, a, input, [role="button"], .p-button, .cursor-pointer')) {
      return;
    }
    this.rowClick.emit(item);
  }

  reset(): void {
    const t = this.table();
    if (t) {
      t.reset();
    }
    this.filteredValue.set(null);
  }

  private formatHeader(field: string): string {
    if (!field) return '';
    return field
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .trim()
      .replace(/\b\w/g, char => char.toUpperCase());
  }
}
