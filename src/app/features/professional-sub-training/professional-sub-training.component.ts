import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser'; 


@Component({
  selector: 'app-professional-sub-training',
  templateUrl: './professional-sub-training.component.html',
  styleUrls: ['./professional-sub-training.component.scss']
})
export class ProfessionalSubTrainingComponent {
  professionalTrainingSubServiceUrl = '/ProfessionalTrnSubPage_api';
  professionalTrainingSubServiceData: any;
  filterprofessionalSubservice: any;
  professionalId:any;
  professionalListData:any;
  constructor(private http: HttpService, private titleService: Title, private meta: Meta
,    private activatedRoute: ActivatedRoute, private loader: LoaderService) { }


  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((params: any) => {
      params.get('id');
      this.professionalId = params.get('id');
      this.onLoadGrcSubService(params.get('id'))
    })
  }

  onLoadGrcSubService(id: any) {
    this.loader.show();
    this.http.get(this.professionalTrainingSubServiceUrl).subscribe(response => {
      this.professionalTrainingSubServiceData = response;
      this.filterprofessionalSubservice = this.professionalTrainingSubServiceData.find((p: any) => p.url_string === id);
      this.loader.hide();
      if (this.filterprofessionalSubservice) {
        this.updateMetaTags(this.filterprofessionalSubservice.prf_trn_meta);  
      }
    })
  }

  updateMetaTags(serviceData: any) {
    this.titleService.setTitle(serviceData.title);
    this.meta.addTags([
      { name: 'description', content: serviceData.description },
      { name: 'keywords', content: serviceData.keywords },
      { name: 'author', content: serviceData.author },
      { name: 'robots', content: serviceData.robots },
      { name: 'googlebot', content: serviceData.googlebot },
      { name: 'language', content: serviceData.language },
      { name: 'google-site-verification', content: serviceData.google_site_verification },
      { property: 'og:url', content: serviceData.og_url },
      { property: 'og:type', content: serviceData.og_type },
      { property: 'og:title', content: serviceData.og_title },
      { property: 'og:description', content: serviceData.og_desc },
      { property: 'og:image', content: serviceData.og_image },
      { name: 'twitter:card', content: serviceData.twitter_card },
      { name: 'twitter:domain', content: serviceData.twitter_domain },
      { name: 'twitter:url', content: serviceData.twitter_url },
      { name: 'twitter:title', content: serviceData.twitter_title },
      { name: 'twitter:description', content: serviceData.twitter_description },
      { name: 'twitter:image', content: serviceData.twitter_image }
    ]);
  }



}
