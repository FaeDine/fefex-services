import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CUSTOMER_LIST } from '../mocks/customer-mocks';
import { Customer } from '../models/customer';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private customers: Customer[] = CUSTOMER_LIST;
  private readonly API_URL: string = 'http://localhost:1337';

  constructor(private httpClient: HttpClient) { }

  getCustomers(): Observable<Customer[]> {
    const apiMethod: string = `${this.API_URL}/api/customers`;
    return this.httpClient.get<Customer[]>(apiMethod);
  }

  getCustomer(id: string): Observable<Customer | undefined> {

    const apiMethod: string = `${this.API_URL}/api/customers/${id}`;
    return this.httpClient.get<Customer>(apiMethod);
  }

  /**
   * Create a customer if valid
   * @param customer The customer to create
   * @returns result of customer creation
   */
  createCustomer(customer: Customer): Observable<Customer> {
    const apiMethod: string = `${this.API_URL}/api/customers`;
    return this.httpClient.post<Customer>(apiMethod, customer, this.httpOptions());

  }

  private httpOptions(): object {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      })
    }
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
