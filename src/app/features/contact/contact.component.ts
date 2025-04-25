import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BannerComponent } from './components/banner/banner.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { GlobalLocationComponent } from './components/global-location/global-location.component';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    BannerComponent,
    ContactFormComponent,
    GlobalLocationComponent
  ]
})
export class ContactComponent { }

