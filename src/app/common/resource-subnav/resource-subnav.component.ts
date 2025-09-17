import { Component, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { LoaderService } from 'src/app/service/loader.service';
@Component({
  selector: 'app-resource-subnav',
  templateUrl: './resource-subnav.component.html',
  styleUrls: ['./resource-subnav.component.scss']
})
export class ResourceSubnavComponent {
  @Output() resourceClicked: EventEmitter<void> = new EventEmitter<void>();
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

  constructor(private router: Router, private loader: LoaderService){}



 onClickResource(event: Event, path: string){
    event.preventDefault(); // Prevent default link behavior
    
    this.loader.show();
    this.router.navigate([path]);
    window.scrollTo(0,0);
    this.loader.hide();
    this.onResourceClick();
  }


  onResourceClick() {
    this.resourceClicked.emit();
  }

}
