// src/app/compb/compb.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-compb',
  templateUrl: './compb.component.html',
  styleUrls: ['./compb.component.scss']
})
export class CompbComponent {
  @Input() getMsgFromParent!: string;

  // 25 inputs
  @Input() meeting!: any;
  @Input() student!: any;
  @Input() employee!: any;
  @Input() booking!: any;
  @Input() course!: any;
  @Input() order!: any;
  @Input() playlist!: any;
  @Input() enrollment!: any;
  @Input() patientRecord!: any;
  @Input() transaction!: any;
  @Input() product!: any;
  @Input() movie!: any;
  @Input() shipment!: any;
  @Input() admission!: any;
  @Input() conference!: any;
  @Input() invoice!: any;
  @Input() orderNow!: any;
  @Input() ticket!: any;
  @Input() transactionBank!: any;
  @Input() productSell!: any;
  @Input() guestBook!: any;
  @Input() cart!: any;
  @Input() restaurantOrder!: any;
  @Input() classSchedule!: any;
  @Input() ecommerceOrder!: any;
}
