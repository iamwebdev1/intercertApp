import { Component,Output,EventEmitter } from '@angular/core';
import { LoaderService } from 'src/app/service/loader.service';
import { Router } from '@angular/router';
import { RESOURCES_MENU } from 'src/app/constants/resources-menu.constant';


@Component({
  selector: 'app-customer-resources',
  templateUrl: './customer-resources.component.html',
  styleUrls: ['./customer-resources.component.scss']
})
export class CustomerResourcesComponent {
  baseUrl: string;
  @Output() resourceClicked: EventEmitter<void> = new EventEmitter<void>();
  resourcesMenu = RESOURCES_MENU;

  constructor(private readonly loader: LoaderService,private readonly router: Router) {
    this.baseUrl = globalThis.location.origin; // http://localhost:4200
  }

  onClickResource(event: Event, path: string){
    event.preventDefault(); // Prevent default link behavior
    
    this.loader.show();
    this.router.navigate([path]);
    globalThis.scrollTo(0,0);
    this.loader.hide();
    this.onResourceClick();
  }


  onResourceClick() {
    this.resourceClicked.emit();
  }
}
