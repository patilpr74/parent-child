import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-compc',
  templateUrl: './compc.component.html',
  styleUrls: ['./compc.component.scss']
})
export class CompcComponent {
  @Input() stringTasks: any[] = [];
}
