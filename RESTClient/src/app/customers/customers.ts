import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject, takeUntil } from 'rxjs';
import { CustomerService } from '../services/customer';
import { Customer } from '../models/customer';

@Component({
  selector: 'app-customers',
  standalone: false,
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers implements OnInit, OnDestroy {
  message?: string;

  customers$?: Observable<Customer[]>;
  private destroy$ = new Subject<void>();


  constructor(private customerService: CustomerService) { }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnInit(): void {
    this.getCustomers();
  }

  getCustomers(): void {
    this.customers$ = this.customerService.getCustomers();
  }

  deleteCustomer(id: string | undefined) {
    if (!!id) {
      this.customerService.deleteCustomer(id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (result: boolean) => {
            if (result) {
              this.message = 'Customer deleted';
              this.getCustomers();
            }
          }
        });
    }
  }
}
