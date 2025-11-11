import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { SharedModule } from './features/shared/shared.module';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './common/header/header.component';
import { FooterComponent } from './common/footer/footer.component';
import { CallToActionComponent } from './common/call-to-action/call-to-action.component';
import { HttpClientModule } from '@angular/common/http';
import { LoaderComponent } from './common/loader/loader.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderSubnavComponent } from './common/header-subnav/header-subnav.component';
import { SideNavComponent } from './common/side-nav/side-nav.component';
import { SidenavSubmenuComponent } from './common/sidenav-submenu/sidenav-submenu.component';
import { ResourceSubnavComponent } from './common/resource-subnav/resource-subnav.component';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { ServicesComponent } from './features/services/services.component';
import { CustomerResourcesComponent } from './features/customer-resources/customer-resources.component';
import { AboutMenuComponent } from './features/about-menu/about-menu.component';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    CallToActionComponent,
    LoaderComponent,
    HeaderSubnavComponent,
    SideNavComponent,
    SidenavSubmenuComponent,
    ResourceSubnavComponent,
    PageNotFoundComponent,
    ServicesComponent,
    CustomerResourcesComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    HttpClientModule,
    BrowserAnimationsModule,
    AutoCompleteModule,
    AutocompleteLibModule,
    AboutMenuComponent,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
