import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {

  constructor(private router: Router) { }


  currentYear: number = new Date().getFullYear();

  onClickhome() {
    this.router.navigate(['home'])
    window.scrollTo(0, 0)
  }


  onClickservice() {
    this.router.navigate(['/services/governance-risk-compliance'])
    window.scrollTo(0, 0)
  }


  onClickresource() {
    this.router.navigate(['/resources/certification-process'])
    window.scrollTo(0, 0)
  }


  onClickcareers() {
    this.router.navigate(['careers'])
    window.scrollTo(0, 0)
  }


  onClickcontact() {
    this.router.navigate(['contactus'])
    window.scrollTo(0, 0)
  }


  onClickVer() {
    this.router.navigate(['/resources/certification-verification'])
    window.scrollTo(0, 0)
  }

  onClickSuspend(){
    this.router.navigate(['/resources/suspended-clients'])
    window.scrollTo(0, 0)
  }

  onClickMark(){
    this.router.navigate(['resources/certification-guideline'])
    window.scrollTo(0, 0)
  }

  onClickCustomerFeedback() {
    this.router.navigate(['/resources/customer-feedback'])
    window.scrollTo(0, 0)
  }

  onclickBlog() {
    this.router.navigate(['blogs'])
    window.scrollTo(0, 0)
  }
}
