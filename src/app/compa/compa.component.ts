// src/app/compa/compa.component.ts
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  meeting, student, employee, booking, course, order, playlist, enrollment,
  patientRecord, transaction, product, movie, shipment, admission, conference,
  invoice, orderNow, ticket, transactionBank, productSell, guestBook, cart,
  restaurantOrder, classSchedule, ecommerceOrder
} from '../module/nestedobject.module';
import { interpolationTasks } from '../module/stringInterpolationData';

@Component({
  selector: 'app-compa',
  templateUrl: './compa.component.html',
  styleUrls: ['./compa.component.scss']
})
export class CompaComponent implements OnInit {
  // Parent message (string) + all objects
  msgForChild = 'Work hard, then party hard !!!';

  msgForCompC = '🧾 work samrt, then party hard !!!';

  meeting = meeting;
  student = student;
  employee = employee;
  booking = booking;
  course = course;
  order = order;
  playlist = playlist;
  enrollment = enrollment;
  patientRecord = patientRecord;
  transaction = transaction;
  product = product;
  movie = movie;
  shipment = shipment;
  admission = admission;
  conference = conference;
  invoice = invoice;
  orderNow = orderNow;
  ticket = ticket;
  transactionBank = transactionBank;
  productSell = productSell;
  guestBook = guestBook;
  cart = cart;
  restaurantOrder = restaurantOrder;
  classSchedule = classSchedule;
  ecommerceOrder = ecommerceOrder;

  stringTasks = interpolationTasks;
  
  constructor(private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.snack.open('Parent loaded — objects ready!', 'Close', {
      duration: 2500,
      panelClass: ['mat-primary']
    });
  }
}
