import { Component } from '@angular/core';
import { SidenavService } from 'src/app/service/sidenav.service';
import { Router } from '@angular/router';
import { LoaderService } from 'src/app/service/loader.service';


@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss']
})
export class SideNavComponent {
  isSubMenuOpen = false;

  resourcesMenu = [
    {
      name: 'Certification Process',
      path: 'resources/certification-process'
    },
    {
      name: 'Certification Verification',
      path: 'resources/certification-verification'
    },
    {
      name: 'Training Certification Verification',
      path: 'resources/training-verification'
    },
    {
      name: 'Suspended Clients',
      path: 'resources/suspended-clients'
    },
    {
      name: 'Certification Marks & Guidelines',
      path: 'resources/certification-guideline'
    },
    {
      name: 'Customer Feedback',
      path: 'resources/customer-feedback'
    },
    {
      name: 'Appeal Handling & Grievances',
      path: 'resources/appeal-handling-and-grievances'
    },
    {
      name: 'Complaint Handling Process',
      path: 'resources/complaint-handling-process'
    },
    {
      name: "News and Blogs",
      path: 'blogs'
    }
  ]


  constructor(public sidenavService: SidenavService,private router: Router, private loader: LoaderService){}

  
  onClickProduct(){
    this.isSubMenuOpen = !this.isSubMenuOpen;
  }

  onClicksubnav(data:any){
    if(data === 'about'){
      this.router.navigate(['about']);
      this.sidenavService.closeSideNav();
      window.scrollTo(0,0);
    } else if(data === 'resources'){
      this.router.navigate(['resources']);
      this.sidenavService.closeSideNav();
      window.scrollTo(0,0);
    } else if(data === 'contact'){
      this.router.navigate(['contactus']);
      this.sidenavService.closeSideNav();
      window.scrollTo(0,0);
    }
  }


  onClickResource(path: string){
    this.router.navigate([path]);
    this.sidenavService.closeSideNav();
    window.scrollTo(0,0);
  }




}
