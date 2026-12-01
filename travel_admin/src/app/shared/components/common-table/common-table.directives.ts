import { Directive, TemplateRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appTableColumn],[appTableCol]',
  standalone: true
})
export class TableColumnDirective {
  col = input<string>('', { alias: 'appTableColumn' });
  colShort = input<string>('', { alias: 'appTableCol' });
  templateRef = inject(TemplateRef);

  name(): string {
    return this.col() || this.colShort();
  }
}

@Directive({
  selector: '[appTableEmpty]',
  standalone: true
})
export class TableEmptyDirective {
  templateRef = inject(TemplateRef);
}

@Directive({
  selector: '[appTableRow]',
  standalone: true
})
export class TableRowDirective {
  templateRef = inject(TemplateRef);
}

@Directive({
  selector: '[appTableCaption]',
  standalone: true
})
export class TableCaptionDirective {
  templateRef = inject(TemplateRef);
}
