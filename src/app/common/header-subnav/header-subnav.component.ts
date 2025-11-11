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
  activeCategoryIndex = 0;
  categories: any[] = [];

   categoryImages: { [id: number]: string } = {
    1: 'assets/images/icons/group007.png',
    2: 'assets/images/icons/Group 1000001846.png',
    4: 'assets/images/icons/Group 1000001846 (1).png',
    3: 'assets/images/icons/Group 1000001846 (2).png',
    
  };

  constructor(
    private http: HttpService,
    private router: Router,
    private loader: LoaderService
  ) {}

  @Output() productClicked: EventEmitter<void> = new EventEmitter<void>();

  ngOnInit() {
    forkJoin({
      navCategory: this.http.get(this.navCategoryUrl),
      navItems: this.http.get(this.navApi)
    }).subscribe(
      ({ navCategory, navItems }) => {
        this.navCategoryData = navCategory;
        this.navbarData = navItems;
        console.log("cate",navCategory);
        
        this.categories = this.navCategoryData.map((cat: any) => {
          const imagePath =
            this.categoryImages[cat.id] 
          return {
            id: cat.id,
            name: cat.title_text || '',
            description: '',
            image: imagePath, 
            baseUrl: cat.url || '',

            // link services belonging to this category
            services: this.navbarData
              .filter(
                (item: any) =>
                  item.service_nav_ctg &&
                  item.service_nav_ctg.id === cat.id
              )
              .map((srv: any) => ({
                title: srv.title_text || '',
                desc: srv.subtext || '',
                url: srv.url_string || '',
                fullUrl:
                  (srv.service_nav_ctg?.url
                    ? '/' + srv.service_nav_ctg.url
                    : '') +
                  '/' +
                  (srv.url_string || '')
              }))
          };
        });
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }

  onMouseEnter(navId: any, index: number) {
    if (this.navbarData) {
      this.filteredData = this.navbarData.filter(
        (item: any) => item.service_nav_ctg && item.service_nav_ctg.id == navId
      );
      this.hoveredIndex = index;
    }
  }

  getDataUrl(data: any): string {
    if (data?.service_nav_ctg?.url && data?.url_string) {
      return `/${data.service_nav_ctg.url}/${data.url_string}`;
    }
    return '#';
  }


 onClickHoveredData(event: Event, data: any, index: number) {
  event.preventDefault();

  if (data?.fullUrl) {
    const finalUrl = data.fullUrl;
    this.router.navigate([finalUrl]);
    this.selectedIndex = index;
    window.scrollTo(0, 0);
    this.onProductClick();
  } else {
    console.warn('Missing fullUrl in data:', data);
  }
}

  onProductClick() {
    this.productClicked.emit();
  }

  onSubMenuClick(event: Event, path: any) {
    event.preventDefault();
    this.router.navigate([path]);
    window.scrollTo(0, 0);
    this.onProductClick();
  }

  setActive(index: number) {
    this.activeCategoryIndex = index;
  }
}
