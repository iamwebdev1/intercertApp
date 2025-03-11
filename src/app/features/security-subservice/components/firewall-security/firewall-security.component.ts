import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-firewall-security',
  templateUrl: './firewall-security.component.html',
  styleUrls: ['./firewall-security.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FirewallSecurityComponent {
  @Input() about: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
  
  }

  data = [
    {
    'sec_title':' Firewall Security Assessment and Configuration Review',
    'sub_text':'In todays interconnected world, where cyber threats continue to evolve, ensuring the effectiveness of your firewall is crucial. A thorough assessment and configuration review help identify potential vulnerabilities and ensure that your firewall is configured optimally to protect sensitive data and critical assets.',
    'desc':'A Firewall Security Assessment and Configuration Review is essential for ensuring the robustness and reliability of your organizations network security. Firewalls act as the first line of defense against unauthorized access and malicious threats by monitoring and controlling incoming and outgoing network traffic based on predefined security rules.'
    }
  ]

}
