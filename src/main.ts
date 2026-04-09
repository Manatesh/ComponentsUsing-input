import { bootstrapApplication } from '@angular/platform-browser';
import { ParentComponent } from './app/parent/parent.component';
import { appConfig } from './app/app.config';

bootstrapApplication(ParentComponent, appConfig)
  .catch(err => console.error(err));
