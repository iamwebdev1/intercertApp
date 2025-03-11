import { Component } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-tools-and-techniques',
  templateUrl: './tools-and-techniques.component.html',
  styleUrls: ['./tools-and-techniques.component.scss']
})
export class ToolsAndTechniquesComponent {
  baseUrl = environment.baseUrl;
  securityData = [
    {
      'sub_title':"Tools and Techniques",
      'desc':"During the security assessment, our penetration testers use a combination of automated and manual tools and techniques to identify the vulnerabilities. This dual approach ensures a thorough examination, leveraging the efficiency of automated tools while applying the nuanced understanding of manual testing. ",
    }
  ]
}
