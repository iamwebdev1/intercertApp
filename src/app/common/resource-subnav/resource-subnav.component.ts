import { Component, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { LoaderService } from 'src/app/service/loader.service';
import { RESOURCES_MENU } from 'src/app/constants/resources-menu.constant';

@Component({
  selector: 'app-resource-subnav',
  templateUrl: './resource-subnav.component.html',
  styleUrls: ['./resource-subnav.component.scss']
})
export class ResourceSubnavComponent {
  @Output() resourceClicked: EventEmitter<void> = new EventEmitter<void>();
  resourcesMenu = RESOURCES_MENU;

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
