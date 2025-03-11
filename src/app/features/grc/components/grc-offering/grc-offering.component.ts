import { Component,Input } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-grc-offering',
  templateUrl: './grc-offering.component.html',
  styleUrls: ['./grc-offering.component.scss']
})
export class GrcOfferingComponent {
  // @Input() secFour:any;

  grcCategory = '/GrcOfferingCtg_api';
  grcOfferingUrl = '/GrcOffering_api';
  grcCategoryData:any;
  grcOfferingData:any;
  finance:any;
  technology:any;
  healthcare:any;
  supplychain:any;
  generaldata:any;
  attestation:any;
  riskManagement:any;
  mainCategoryId:any;
  resultedData:any;
  HighlightRow: Number | undefined;

  constructor(private http: HttpService, private router: Router){}

  ngOnInit(){
    this.onLoadGrcCategory();
    this.onLoadGrcOffering();
  }

  onLoadGrcCategory() {
    this.http.get(this.grcCategory).subscribe(response => {
      this.grcCategoryData = response;
      // Check if grcOfferingData is also loaded, then set default selection
      if (this.grcCategoryData && this.grcCategoryData.length > 0 && this.grcOfferingData) {
        this.OnClickName(this.grcCategoryData[0].id);
      }
    });
  }
  
  onLoadGrcOffering() {
    this.http.get(this.grcOfferingUrl).subscribe(response => {
      this.grcOfferingData = response;
      // Check if grcCategoryData is also loaded, then set default selection
      if (this.grcCategoryData && this.grcCategoryData.length > 0 && this.grcOfferingData) {
        this.OnClickName(this.grcCategoryData[0].id);
      }
    });
  }
  onClickData(data:any){
    this.router.navigate([data]);
    window.scrollTo(0,0)
  }

  OnClickName(id: any) {
    this.mainCategoryId = id;
    this.resultedData = this.grcOfferingData.filter((data: any) => data.grc_offering_ctg.id == id);

  }

  selected(careerId: any) {
    if (this.mainCategoryId && careerId === this.mainCategoryId) {
      return 'selectedColor';
    } else {
      return 'unselectedColor';
    }
  }

  clickHighlighted(index: any) {
    this.HighlightRow = index;
  }

}
