import { Component, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { TranslateService } from 'src/app/service/translate.service';
import { SidenavService } from 'src/app/service/sidenav.service';
import { forkJoin } from 'rxjs';
import { CombineResponse } from 'src/app/models/combineReponse';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  showSubnav: boolean = false;
  resSubnav: boolean = false;
  filteredProducts: any;
  allData: any;
  listUrl = '/Search_api'
  listData: any;
  filteredLists: any;
  selectedService:any;
  hideSearchBar = false;
  menus = [
    {
      "name": "home",
    }
  ]

  constructor(private sideNavService: SidenavService, private router: Router, private renderer: Renderer2, private loaderService: LoaderService, private http: HttpService) { }


  ngOnInit(): void {
    this.onLoadLists();
  }

  translatePage(event: any) {
    const lang = event.target.value;
    this.setLanguage(lang);
  }

  setLanguage(lang: string) {
    const googleTranslateElement = document.querySelector('.goog-te-combo');
    if (googleTranslateElement) {
      (googleTranslateElement as HTMLSelectElement).value = lang;
      googleTranslateElement.dispatchEvent(new Event('change'));
    }
  }

  openSidenav() {
    this.sideNavService.openSideNav();
  }

  isSubnavOpen = true;

  openSubnav() {
    this.isSubnavOpen = true;
  }

  closeSubnav() {
    this.isSubnavOpen = false;
  }


  keepSubnavOpen() {
    this.isSubnavOpen = true;
  }


  contact() {
    this.router.navigate(['/contactus']);
    window.scrollTo(0, 0)
  }

  about() {
    this.router.navigate(['/about']);
    window.scrollTo(0, 0)
  }

  home() {
    this.router.navigate(['/home']);
    window.scrollTo(0, 0)
  }

  onLoadLists() {
    this.http.get(this.listUrl).subscribe(response => {
      this.listData = response;
      this.filteredLists = this.listData;
    });
  }
  
  onServiceSelect(event: any) {
    this.selectedService = event.value;
    let url = this.selectedService.url;
    this.router.navigate([url]);
    this.showSubnav = false;
    window.scrollTo(0,0);
    this.selectedService = ''
    this.hideSearchBar = false;
  }
  
  searchService(event: any) {
    if (!this.listData) {
      return;
    }
    this.filteredLists = this.listData.filter((service: any) =>
      service.title_text.toLowerCase().includes(event.query.toLowerCase())
    );
  }


  onClickSearchButton(){
    this.hideSearchBar = !this.hideSearchBar;
  }
}
