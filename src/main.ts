import { bootstrapApplication } from '@angular/platform-browser';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

if (typeof (BsDropdownModule as any).forRoot !== 'function') {
  (BsDropdownModule as any).forRoot = () => ({
    ngModule: BsDropdownModule,
    providers: []
  });
}

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

