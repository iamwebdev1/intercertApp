import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { LoaderService } from 'src/app/service/loader.service';
import { Router } from '@angular/router';
import { RESOURCES_MENU } from 'src/app/constants/resources-menu.constant';
import { StructuredDataService } from 'src/app/service/structured-data.service'; // ✅ Import service

@Component({
  selector: 'app-customer-resources',
  templateUrl: './customer-resources.component.html',
  styleUrls: ['./customer-resources.component.scss']
})
export class CustomerResourcesComponent implements OnInit {
  baseUrl: string;
  @Output() resourceClicked: EventEmitter<void> = new EventEmitter<void>();
  resourcesMenu = RESOURCES_MENU;

  constructor(
    private readonly loader: LoaderService,
    private readonly router: Router,
    private readonly structuredDataService: StructuredDataService // ✅ Injected
  ) {
    this.baseUrl = globalThis.location.origin; // http://localhost:4200 or your live domain
  }

  ngOnInit(): void {
    this.addJSONLDScript(); // ✅ Add JSON-LD on init
  }

  onClickResource(event: Event, path: string): void {
    event.preventDefault(); // Prevent default link behavior

    this.loader.show();
    this.router.navigate([path]);
    globalThis.scrollTo(0, 0);
    this.loader.hide();
    this.onResourceClick();
  }

  onResourceClick(): void {
    this.resourceClicked.emit();
  }

  private addJSONLDScript(): void {
    const overrides = {
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/resources"
      },
      headline: "Customer Resources | INTERCERT",
      description: "Explore INTERCERT’s Customer Resources - certification process, verification, feedback, grievances, and latest news & blogs.",
      datePublished: "2025-10-13",
      dateModified: "2025-10-13",
      url: "https://www.intercert.com/resources"
    };

    const schema = this.structuredDataService.getCommonSchemaData(overrides);
    this.structuredDataService.addStructuredData(schema);
  }
}
