import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Customers } from './customers/customers';
import { CustomerDetails } from './customer-details/customer-details';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'customers', component: Customers },
  { path: 'customer/new', component: CustomerDetails },
  { path: 'customer/:id', component: CustomerDetails },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: Home }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
