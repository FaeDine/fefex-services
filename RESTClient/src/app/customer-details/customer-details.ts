import { Component, OnDestroy, OnInit } from '@angular/core';
import { Customer } from '../models/customer';
import { CustomerService } from '../services/customer';
import { Subject, takeUntil } from 'rxjs';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-customer-details',
  standalone: false,
  templateUrl: './customer-details.html',
  styleUrl: './customer-details.css',
})
export class CustomerDetails implements OnInit, OnDestroy {
  message?: string;
  customer: Customer = new Customer();
  id?: string;
  loadingCustomer: boolean = false;
  customerSaving: boolean = false;
  button: string = "The Button Text";
  messages: string[] = [];

  private destroy$ = new Subject<void>();

  constructor(public customerService: CustomerService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      this.id = params['id'];
      console.log(this.id);

      this.getCustomer();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private getCustomer() {
    if (this.id != null) {
      this.loadingCustomer = true;
      this.button = 'Save';

      this.customerService.getCustomer(this.id)
      .pipe(takeUntil(this.destroy$)).subscribe({
        next: customer => {
          if (!!customer)
            this.customer = customer;
        },
        error: () => this.messages.push(`Customer Id: ${this.id} not found`),
        complete: () => { this.loadingCustomer = false }
      });
    } else {
      this.button = 'Create';
      this.customer = new Customer();
    }
  }

  onFormSubmit(form: NgForm): void {
    this.message = '';

    if (form.invalid) {
      this.message = 'Submission invalid';
      return;
    }

    this.customer = form.value;

    this.customer = form.value;
    this.messages = [];
    this.message = '';

    if (this.customer.id === undefined) {
      this.createCustomer(form);
    } else {
      this.saveCustomer();
    }
  }

  /**
   * 
   * @param form 
   */
  private createCustomer(form: NgForm) {
    this.customerSaving = true;
    this.customerService.createCustomer(this.customer).pipe(takeUntil(this.destroy$)).subscribe({
      next: customer => {

        if (!!customer) {
          this.message = `New Customer created. Customer Id: ${customer.id}`;
          this.customer = new Customer();
          form.resetForm();
        }
      },
      error: err => {
        this.messages.push(...err.error);
        this.customerSaving = false
      }
      , complete: () => this.customerSaving = false
    });
  }

  /**
   * Save customer
   * @param form 
   */
  private saveCustomer() {
    this.customerSaving = true;
    this.customerService.updateCustomer(this.customer).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.message = `Customer Id saved. Id: ${this.customer.id}`;
      },
      error: err => {
        this.messages.push(...err.error);
        this.customerSaving = false
      },
      complete: () => this.customerSaving = false
    });
  }
}
