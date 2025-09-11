import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BannerComponent } from './components/banner/banner.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { GlobalLocationComponent } from './components/global-location/global-location.component';
import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    BannerComponent,
    ContactFormComponent,
    GlobalLocationComponent
  ]
})
export class ContactComponent { 

  constructor(private seo: SeoService) {}
      
        ngOnInit() {
          this.seo.loadMeta('contactus');
        }
  
}
