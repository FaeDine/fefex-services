import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Customers } from './customers/customers';
import { CustomerDetails } from './customer-details/customer-details';
import { FormsModule } from '@angular/forms';
import { Home } from './home/home';

@NgModule({
  declarations: [
    App,
    Customers,
    CustomerDetails,
    Home
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
    // TODO 6.1: add provideHttpClient() here (and import it)
  ],
  bootstrap: [App]
})
export class AppModule { }
