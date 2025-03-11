import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-guidance-table',
  templateUrl: './guidance-table.component.html',
  styleUrls: ['./guidance-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GuidanceTableComponent {
  @Input() guidance: any;
  list: any;

  ngOnInit(){
    this.list = this.guidance.cmg_sec_four_list;
  }

  guidelines = [
    {
      use: "Without a Statement",
      products: "Not Allowed",
      transport: "Not Allowed",
      advertise: "Not Allowed"
    },
    {
      use: "Statement including reference: (Identification example brand or name of the certified client The type of management system and the applicable standard, INTERCERT)",
      products: "Not Allowed",
      transport: "Not Allowed",
      advertise: "Not Allowed"
    },
    {
      use: "Laboratory test, calibration or inspection reports or test certificates",
      products: "Not Allowed",
      transport: "Not Allowed",
      advertise: "Not Allowed"
    }
  ]

}
