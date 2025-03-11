import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-testing',
  templateUrl: './testing.component.html',
  styleUrls: ['./testing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TestingComponent {
  @Input() testing: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
  }

  data2 = [
    {
      'sec_title':'Vulnerability Assessment and Penetration Testing (VAPT)',
      'desc':'This approach integrates both VA and PT methodologies. It begins with a comprehensive vulnerability assessment to identify weaknesses and then verifies their exploitable potential through penetration testing. VAPT aims to provide a holistic view of security vulnerabilities and risks within an organizations infrastructure, helping to prioritize and mitigate potential threats effectively.'
    }
  ]


  data3 = [
    {
      'sec_title':'Requirement of Vulnerability Assessment and Penetration Testing ',
      'desc':'In an era where cyber threats are ever-evolving, safeguarding your organizations digital assets is important. Vulnerability Assessment and Penetration Testing (VAPT) play a vital role in identifying and addressing potential security weaknesses.'
    }
  ]

}
