import {Component} from '@angular/core';
import { Desktop1Component } from '../desktop-1/desktop-1.component';

@Component({
  selector: 'app-root',
  imports: [ Desktop1Component ],
  template: `<app-desktop-1 />`,
})
export class AppComponent {}
