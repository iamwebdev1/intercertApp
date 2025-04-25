import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';

@Component({
  selector: 'app-global-location',
  templateUrl: './global-location.component.html',
  styleUrls: ['./global-location.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class GlobalLocationComponent {
  safeMapUrl: SafeResourceUrl | undefined;

  contactData:any;
  contactDetailUrl = '/ContactDetail_api';
  data:any;


  constructor(private sanitizer: DomSanitizer, private http: HttpService, private loader: LoaderService) {}

  ngOnInit(){
      this.getallcontactDetail();
  }


  getallcontactDetail(){
    this.loader.show();
    this.http.get(this.contactDetailUrl).subscribe(response =>{
      this.contactData = response;
      this.loader.hide();
      this.onClickLocation(this.contactData[0].id);
    })
  }


  onClickLocation(locId: any) {
    this.data = this.contactData.find((loc: any) => loc.id == locId);
    if (this.data?.location_map) {
      this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.data.location_map);
    }
  }
}
