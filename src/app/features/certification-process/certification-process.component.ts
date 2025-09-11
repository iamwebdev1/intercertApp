import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-certification-process',
  templateUrl: './certification-process.component.html',
  styleUrls: ['./certification-process.component.scss']
})
export class CertificationProcessComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit() {
    this.seo.loadMeta('resources/certification-process');
  }

}
