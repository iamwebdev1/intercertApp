import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { StructuredDataService } from 'src/app/service/structured-data.service';

@Component({
  selector: 'app-appeal-handling',
  templateUrl: './appeal-handling.component.html',
  styleUrls: ['./appeal-handling.component.scss']
})
export class AppealHandlingComponent implements OnInit {

  appealHandle = '/AHList_api';
  appealHeading = '/AppealHandling_api';
  appeal: any;
  heading: any;

  constructor(
    private readonly http: HttpService,
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.onLoadSuspendedClients();

    this.structuredDataService.addStructuredData(
      this.structuredDataService.getCommonSchemaData({
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.intercert.com/resources/appeal-handling-and-grievances"
        },
        headline: "Appeal Handling Process and Grievances – INTERCERT",
        description: "Explore how INTERCERT handles client appeals and grievances with impartiality. Our clear process ensures transparency, fairness, and client trust."
      })
    );
  }

  onLoadSuspendedClients(): void {
    this.http.get(this.appealHandle).subscribe(response => {
      this.appeal = response;
    });

    this.http.get(this.appealHeading).subscribe(response => {
      this.heading = response;
    });
  }
}
