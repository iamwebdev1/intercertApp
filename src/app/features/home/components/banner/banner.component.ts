import { AfterViewInit, Component, OnInit, ViewChild, ElementRef} from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { SlickCarouselComponent } from 'ngx-slick-carousel';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss']
})
export class BannerComponent implements OnInit {

  @ViewChild('backgroundVideo') videoElement!: ElementRef;

  bannerUrl = '/VideoBannerViewSet_api';
  banner: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
  }

  ngAfterViewInit(): void {
    const video = this.videoElement.nativeElement;
    
    video.muted = true;
    video.autoplay = true;
    video.playsInline = true;
    video.loop = true;
  
    video.play().catch((error: any) => {
      console.error("Autoplay failed:", error);
        const enablePlayback = () => {
        video.play();
        document.removeEventListener('click', enablePlayback);
      };
      document.addEventListener('click', enablePlayback);
    });
  }


}
