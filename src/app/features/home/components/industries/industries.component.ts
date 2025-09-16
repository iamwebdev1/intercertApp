// import { Component, ViewChild } from '@angular/core';
// import { SlickCarouselComponent } from 'ngx-slick-carousel';
// import { HttpService } from 'src/app/service/http.service';
// import { Router } from '@angular/router';
// import { environment } from 'src/environment/environment';


// @Component({
//   selector: 'app-industries',
//   templateUrl: './industries.component.html',
//   styleUrls: ['./industries.component.scss']
// })
// export class IndustriesComponent {
//   baseUrl = environment.baseUrl;
//   industryUrl = '/IndustryWeServe_api';
//   industryData: any;
//   @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
//   hoveredIndex: number | null = null;

//   constructor(private http: HttpService, private router: Router) { }

//   ngOnInit() {
//     this.onLoadIndustries()
//   }

//   onLoadIndustries() {
//     this.http.get(this.industryUrl).subscribe(response => {
//       this.industryData = response;
//     })
//   }

//   buttonClick = 1;
//   currentIndex = 0;


//   moveLeft() {
//     this.currentIndex = (this.currentIndex - 1 + this.industryData.length) % this.industryData.length;
//   }

//   moveRight() {
//     this.currentIndex = (this.currentIndex + 1) % this.industryData.length;
//   }

//   trackByFn(index: number, item: any) {
//     return index;
//   }



//   onClickList(url: any) {
//     this.router.navigate([url]);
//     window.scrollTo(0, 0)
//   }

//   isReadMore(title: string): boolean {
//     return title.trim().toLowerCase().includes('...  read more');
//   }

// }


import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { Router } from '@angular/router';
import { environment } from 'src/environment/environment';

interface IndustryList {
  id: number;
  title: string;
  url: string;
}

interface IndustryData {
  id: number;
  title: string;
  description: string;
  image: string;
  industry_lists: IndustryList[];
}

@Component({
  selector: 'app-industries',
  templateUrl: './industries.component.html',
  styleUrls: ['./industries.component.scss']
})
export class IndustriesComponent implements OnInit {
  baseUrl = environment.baseUrl;
  industryUrl = '/IndustryWeServe_api';
  industryData: IndustryData[] = [];
  hoveredIndex: number | null = null;
  currentIndex = 0;

  constructor(private http: HttpService, private router: Router) { }

  ngOnInit() {
    this.onLoadIndustries();
  }

  onLoadIndustries() {
    this.http.get(this.industryUrl).subscribe({
      next: (response: any) => {
        this.industryData = response || [];
      },
      error: (error) => {
        console.error('Error loading industries:', error);
      }
    });
  }

  moveLeft() {
    this.currentIndex = (this.currentIndex - 1 + this.industryData.length) % this.industryData.length;
  }

  moveRight() {
    this.currentIndex = (this.currentIndex + 1) % this.industryData.length;
  }

  trackByFn(index: number, item: any) {
    return item.id || index;
  }

  // Generate the href URL
  getIndustryUrl(url: string): string {
    return url || 'javascript:void(0);';
  }

  // Handle click event with prevention of default behavior
  onClickList(event: Event, url: string): void {
    // Prevent default anchor behavior
    event.preventDefault();
    
    if (url) {
      // Use Angular router for navigation
      this.router.navigate([url]);
      window.scrollTo(0, 0);
    } else {
      console.error('Navigation URL is undefined');
    }
  }

  isReadMore(title: string): boolean {
    return title.trim().toLowerCase().includes('...  read more');
  }
}