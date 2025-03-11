import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-benfits',
  templateUrl: './benfits.component.html',
  styleUrls: ['./benfits.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BenfitsComponent {
  @Input() benefit: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){

  }



  // benefits = [
  //   {
  //     value: "Protect sensitive cardholder data and reduce the risk of data breaches."
  //   },
  //   {
  //     value: "Build trust with customers by demonstrating a commitment to security and data protection."
  //   },
  //   {
  //     value: "Deploy technical solutions such as firewalls, encryption, and intrusion detection systems to safeguard cardholder data."
  //   },
  //   {
  //     value: "Avoid penalties and legal consequences by complying with industry standards and regulations."
  //   },
  //   {
  //     value: "Streamline security processes and improve overall operational efficiency."
  //   }
  // ]
}
