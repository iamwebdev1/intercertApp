import { Component,Input,ChangeDetectionStrategy } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-dynamic-testing',
  templateUrl: './dynamic-testing.component.html',
  styleUrls: ['./dynamic-testing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DynamicTestingComponent {
   @Input() secFour:any;
   baseUrl = environment.baseUrl;
  securityData = [
    {
      'sub_title':"Dynamic Testing (Tool + Manual Assessment)",
      'desc':"Dynamic testing involves both automated tools and manual testing techniques to simulate real-world attacks. Manual testing involves skilled security professionals who apply their expertise to discover vulnerabilities that require human intuition and creativity to identify. This method identifies vulnerabilities that could be exploited during runtime.",
    }
  ]


  list_text = [
   {
      'name':" Web",
      'text':"Burp Suite, OWASP ZAP, Kali Linux"
   },
   {
      'name':"Infrastructure",
      'text':"Kali Linux, Nmap, Manual Testing"
   },
   {
      'name':"Mobile",
      'text':"MobSF, Burp Suite, Kali Linux, NOX, Genymotion, Manual Testing"
   },
   {
      'name':" Cloud",
      'text':"Nessus, CloudSploit, Manual Testing"
   },
   {
      'name':"Source Code Review",
      'text':"SonarQube, Fortify, Codecy, Manual Testing"
   },
   {
      'name':"Postman API, Manual Testing",
      'text':"Postman API, Manual Testing"
   },
  ]
}
