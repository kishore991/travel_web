import { Component, input, output, model, OnInit, OnDestroy, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-common-search',
  standalone: true,
  imports: [CommonModule, FormsModule, InputTextModule],
  templateUrl: './common-search.component.html',
  styleUrl: './common-search.component.scss'
})
export class CommonSearchComponent implements OnInit, OnDestroy {
  placeholder = input<string>('Search...');
  styleClass = input<string>('w-full sm:w-20rem');
  debounceMs = input<number>(300);
  query = model<string>('');
  search = output<string>();
  searchWord = output<string>();

  inputValue = signal<string>('');
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor() {
    effect(() => {
      this.inputValue.set(this.query());
    });
  }

  ngOnInit(): void {
    this.searchSubject


    
      .pipe(
        debounceTime(this.debounceMs()),
        distinctUntilChanged(),
        switchMap(term => of(term)),
        takeUntil(this.destroy$)
      )
      .subscribe(term => {
        this.query.set(term);
        this.search.emit(term);
        this.searchWord.emit(term);
      });
  }

  onSearchChange(val: string): void {
    this.inputValue.set(val);
    this.searchSubject.next(val);
  }

  clearSearch(): void {
    this.inputValue.set('');
    this.searchSubject.next('');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
