import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { SidenavService } from 'src/app/service/sidenav.service';
import { LoaderService } from 'src/app/service/loader.service';
import { forkJoin } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-sidenav-submenu',
  templateUrl: './sidenav-submenu.component.html',
  styleUrls: ['./sidenav-submenu.component.scss']
})
export class SidenavSubmenuComponent {
  navCategoryUrl = '/ServiceNavCatg_api';
  navApi = '/ServiceNav_api';
  navCategoryData: any;
  navbarData: any;
  filteredData: any[] = [];
  hoveredIndex: number = -1;
  selectedIndex: number | null = null;
  expandedPanelIndex: number | null = null;
  expandedMainPanelIndex: number | null = null; 
  expandedSubPanels: boolean[] = [false, false];
  expandedPanels: boolean[] = [false, false]; 
  constructor(private router: Router, private http: HttpService, private loader: LoaderService
,    public sidenavService: SidenavService,  private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loader.show();  // Start the loader before requests
    forkJoin({
      navCategory: this.http.get(this.navCategoryUrl),
      navItems: this.http.get(this.navApi)
    }).subscribe(
      ({ navCategory, navItems }) => {
        this.navCategoryData = navCategory || []; // Ensure non-null array
        this.navbarData = navItems || []; // Ensure non-null array
        this.loader.hide(); // Stop the loader after data is loaded
      },
      error => {
        this.loader.hide(); // Stop loader in case of error
      }
    );
  }

  onMouseEnter(navId: any, index: number) {
    if (this.navbarData && navId) {
      this.filteredData = this.navbarData.filter((item: any) => item.service_nav_ctg?.id === navId);
      this.hoveredIndex = index;
      this.cdr.detectChanges(); // Trigger UI update
    } else {
    }
  }


  toggleMainPanel(index: number) {
    this.expandedMainPanelIndex = this.expandedMainPanelIndex === index ? null : index;
    this.expandedPanels = [false, false]; 
  }
  
  onClickHoveredData(data: any, index: number) {
    if (data) {
      let mainUrl = data.service_nav_ctg.url;
      const url = `${mainUrl}/${data.url_string}`;
      this.router.navigate([url]);
      this.selectedIndex = index;
      this.sidenavService.closeSideNav();
      window.scrollTo(0, 0);
    }
  }

  onSubMenuClick(path: any) {
    this.router.navigate([path]);
    this.sidenavService.closeSideNav();
    window.scrollTo(0, 0);
  }
}
