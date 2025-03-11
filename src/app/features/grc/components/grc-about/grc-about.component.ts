import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-grc-about',
  templateUrl: './grc-about.component.html',
  styleUrls: ['./grc-about.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GrcAboutComponent {
@Input() secOne:any;
  grcData = [
    {
      'sec_title':'Governance, Risk, and Compliance',
      'sub_text':'Governance risk and compliance, also known as GRC, is a very important term for organizations, ensuring they achieve objectives, address uncertainty, and act with integrity. Simply put, GRC is a strategy for tackling problems in governance, risk management, and compliance. Thats where Governance, Risk, and Compliance solutions come in to help professionals with holistic solutions.',
      'desc':'INTERCERT provides Governance, Risk, and Compliance (GRC) management services consisting of various frameworks/standards for aligning organizational information technology with business goals, managing risks, fulfilling applicable regulations, leading organizations to achieve organizational goals reliably, removing uncertainty, and meeting compliance requirements.'
    }

  ]

}
