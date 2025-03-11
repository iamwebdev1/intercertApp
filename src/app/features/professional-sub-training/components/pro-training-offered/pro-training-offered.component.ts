import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-pro-training-offered',
  templateUrl: './pro-training-offered.component.html',
  styleUrls: ['./pro-training-offered.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProTrainingOfferedComponent {
  @Input() secFive:any;
  listData:any;
  listUrl = '/ProfessionalList_api';
  baseUrl = environment.baseUrl;
  constructor(private http: HttpService) {}

  ngOnInit(){
    this.onLoadProfessionalList();
  }

  onLoadProfessionalList(){
    this.http.get(this.listUrl).subscribe(response =>{
      this.listData = response;
    })
  }
}
