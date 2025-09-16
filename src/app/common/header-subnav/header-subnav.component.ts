import { Component, Output, EventEmitter } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { Router } from '@angular/router';
import { LoaderService } from 'src/app/service/loader.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-header-subnav',
  templateUrl: './header-subnav.component.html',
  styleUrls: ['./header-subnav.component.scss']
})
export class HeaderSubnavComponent {
  navCategoryUrl = '/ServiceNavCatg_api';
  navApi = '/ServiceNav_api';
  navCategoryData: any;
  navbarData: any;
  filteredData: any;
  hoveredIndex: number = -1;
  selectedIndex: number | null = null;


  constructor(private http: HttpService, private router: Router, private loader: LoaderService) { }
  @Output() productClicked: EventEmitter<void> = new EventEmitter<void>();


  ngOnInit() {
    forkJoin({
      navCategory: this.http.get(this.navCategoryUrl),
      navItems: this.http.get(this.navApi)
    }).subscribe(
      ({ navCategory, navItems }) => {
        this.navCategoryData = navCategory;
        this.navbarData = navItems;
      },
      error => {
       
      }
    );
  }


  // onLoadNavCategory() {
  //   this.http.get(this.navCategoryUrl).subscribe(response => {
  //     this.navCategoryData = response;
  //   })
  // }


  // onLoadNav() {
  //   this.http.get(this.navApi).subscribe(response => {
  //     this.navbarData = response;
  //     console.log(this.navbarData)
  //   })
  // }

  onMouseEnter(navId: any, index: number) {
    if (this.navbarData) {
      this.filteredData = this.navbarData.filter((item: any) => item.service_nav_ctg && item.service_nav_ctg.id == navId);
      this.hoveredIndex = index;
    } else {
    }
  }


  getDataUrl(data: any): string {
  if (data && data.service_nav_ctg && data.service_nav_ctg.url && data.url_string) {
    return `/${data.service_nav_ctg.url}/${data.url_string}`;
  }
  return '#';
}

onClickHoveredData(event: Event, data: any, index: number) {
  event.preventDefault(); // Prevent default link behavior
  
  if (data) {
    let mainUrl = data.service_nav_ctg.url;
    let url = mainUrl + '/' + data.url_string;
    this.router.navigate([url]);
    this.selectedIndex = index;
    window.scrollTo(0, 0);
    this.onProductClick();
  }
}


  onProductClick() {
    this.productClicked.emit();
  }

  onSubMenuClick(event: Event, path: any) {
    event.preventDefault(); // Prevent default link behavior
    
    this.router.navigate([path]);
    window.scrollTo(0, 0);
    this.onProductClick();
  }
}
