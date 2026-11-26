import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CUSTOMER_LIST } from '../mocks/customer-mocks';
import { Customer } from '../models/customer';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private customers: Customer[] = CUSTOMER_LIST;
  // TODO 6.1: add API_URL and inject HttpClient here

  getCustomers(): Observable<Customer[]> {
    // TODO 6.1: replace the mock data with a GET to /api/customers
    return of(this.customers);
  }

  getCustomer(id: string): Observable<Customer | undefined> {
    // TODO 6.1: replace the mock data with a GET to /api/customers/:id
    const queryCustomer: Customer | undefined = this.customers.find(c => c.id === id);
    return of(queryCustomer);
  }

  /**
   * Create a customer if valid
   * @param customer The customer to create
   * @returns result of customer creation
   */
  createCustomer(customer: Customer): Observable<Customer> {
    // TODO 6.1: replace the mock data with a POST to /api/customers
    // (the server creates the id, so the pseudo auto-increment below goes away)
    customer.id = (
      Math.max(...this.customers.map(c => Number(c.id) || 0)) + 1
    ).toString();
    this.customers.push(customer);
    return of(customer);
  }

  /**
   * Customer update method
   * @param customer the Customer to update
   */
  public updateCustomer(customer: Customer): Observable<boolean> {
    // TODO 6.1: replace the mock data with a PATCH to /api/customers/:id
    if (!customer.id)
      return of(false);

    this.customers = this.customers.filter(c => c.id !== customer.id);
    this.customers.push(customer);

    return of(true);
  }

  /**
   * Delete a customer
   * @param id the customer Id to delete
   */
  public deleteCustomer(id: string): Observable<boolean> {
    // TODO 6.1: replace the mock data with a DELETE to /api/customers/:id
    this.customers = this.customers.filter(c => c.id !== id);
    return of(true);
  }
}
