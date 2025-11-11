import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';


@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  url = '/AboutUsMeta_api';
  constructor(private meta: Meta,private route: ActivatedRoute, private titleService: Title, private http: HttpService, private loader: LoaderService) {}

  ngOnInit(): void {
    this.loader.show();
    this.http.get(this.url).subscribe((response:any) => {
      const metaData = response[0];
      this.loader.hide();
      this.titleService.setTitle(metaData.title);
      this.meta.addTags([
        { name: 'description', content: metaData.description },
        { name: 'keywords', content: metaData.keywords },
        { name: 'author', content: metaData.author },
        { name: 'robots', content: metaData.robots },
        { name: 'googlebot', content: metaData.googlebot },
        { name: 'language', content: metaData.language },
        { name: 'google-site-verification', content: metaData.google_site_verification },
        { property: 'og:url', content: metaData.og_url },
        { property: 'og:type', content: metaData.og_type },
        { property: 'og:title', content: metaData.og_title },
        { property: 'og:description', content: metaData.og_desc },
        { property: 'og:image', content: metaData.og_image },
        { name: 'twitter:card', content: metaData.twitter_card },
        { name: 'twitter:domain', content: metaData.twitter_domain },
        { name: 'twitter:url', content: metaData.twitter_url },
        { name: 'twitter:title', content: metaData.twitter_title },
        { name: 'twitter:description', content: metaData.twitter_desc },
        { name: 'twitter:image', content: metaData.twitter_image }
      ]);
    });
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        const element = document.getElementById(fragment);
        if (element) {
          // Delay ensures the section is rendered before scrolling
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    });
  }
}
