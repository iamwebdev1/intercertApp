import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-quality-managment',
  templateUrl: './quality-managment.component.html',
  styleUrls: ['./quality-managment.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QualityManagmentComponent {
@Input() secOne:any;
  security = [
    {
      heading: "ISO 9001:2015 - Quality Management System",
      desc: "ISO 9001:2015 is a globally acknowledged standard that outlines requirements for implementing a Quality Management System (QMS). It demonstrates an organization's dedication to meeting customer expectations by aligning processes with their needs. This standard applies universally, emphasizing a risk-based approach to enhance process efficiency and address potential risks and opportunities proactively."
    }
  ]

}
