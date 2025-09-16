import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';

interface GrcCategory {
  id: number;
  title_text: string;
}

interface GrcOffering {
  id: number;
  title_text: string;
  subtext: string;
  url_string: string;
  grc_offering_ctg: {
    id: number;
  };
}

@Component({
  selector: 'app-grc-offering',
  templateUrl: './grc-offering.component.html',
  styleUrls: ['./grc-offering.component.scss']
})
export class GrcOfferingComponent implements OnInit {
  grcCategory = '/GrcOfferingCtg_api';
  grcOfferingUrl = '/GrcOffering_api';
  grcCategoryData: GrcCategory[] = [];
  grcOfferingData: GrcOffering[] = [];
  resultedData: GrcOffering[] = [];
  mainCategoryId: number | null = null;
  HighlightRow: number | null = null;

  constructor(private http: HttpService, private router: Router) {}

  ngOnInit() {
    this.onLoadGrcCategory();
    this.onLoadGrcOffering();
  }

  onLoadGrcCategory() {
    this.http.get(this.grcCategory).subscribe({
      next: (response: any) => {
        this.grcCategoryData = response || [];
        // Set default selection if both data sets are loaded
        this.setDefaultSelection();
      },
      error: (error) => {
        console.error('Error loading GRC categories:', error);
      }
    });
  }
  
  onLoadGrcOffering() {
    this.http.get(this.grcOfferingUrl).subscribe({
      next: (response: any) => {
        this.grcOfferingData = response || [];
        // Set default selection if both data sets are loaded
        this.setDefaultSelection();
      },
      error: (error) => {
        console.error('Error loading GRC offerings:', error);
      }
    });
  }

  private setDefaultSelection() {
    if (this.grcCategoryData.length > 0 && this.grcOfferingData.length > 0) {
      this.OnClickName(this.grcCategoryData[0].id);
      this.HighlightRow = 0;
    }
  }

  // Generate the href URL
  getGrcUrl(urlString: string): string {
    return urlString || 'javascript:void(0);';
  }

  // Handle click event with prevention of default behavior
  onClickData(event: Event, urlString: string): void {
    // Prevent default anchor behavior
    event.preventDefault();
    
    if (urlString) {
      this.router.navigate([urlString]);
      window.scrollTo(0, 0);
    } else {
      console.error('Navigation URL is undefined');
    }
  }

  OnClickName(id: number) {
    this.mainCategoryId = id;
    this.resultedData = this.grcOfferingData.filter(
      (data: GrcOffering) => data.grc_offering_ctg.id === id
    );
  }

  selected(categoryId: number): string {
    if (this.mainCategoryId && categoryId === this.mainCategoryId) {
      return 'selectedColor';
    } else {
      return 'unselectedColor';
    }
  }

  clickHighlighted(index: number) {
    this.HighlightRow = index;
  }
}