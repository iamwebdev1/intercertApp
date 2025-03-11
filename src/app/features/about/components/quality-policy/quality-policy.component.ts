import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-quality-policy',
  templateUrl: './quality-policy.component.html',
  styleUrls: ['./quality-policy.component.scss']
})
export class QualityPolicyComponent {
  url = '/ImplementOfIP_api'
  data: any;
  conflictUrl = '/ImpartialityConflict_api';
  conflictData: any;

  conflictExtraUrl = '/ImpartialityAddition_api';
  conflictExtraData: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadImplements();
    this.loadConflictData();
    this.loadConflictExtraData();
  }


  loadImplements() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }

  
  loadConflictData() {
    this.http.get(this.conflictUrl).subscribe(response => {
      this.conflictData = response;
    })
  }

  loadConflictExtraData() {
    this.http.get(this.conflictExtraUrl).subscribe(response => {
      this.conflictExtraData = response;
    })
  }

}
