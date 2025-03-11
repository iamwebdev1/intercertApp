import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ImageService } from 'src/app/service/image.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-mark-guideline',
  templateUrl: './mark-guideline.component.html',
  styleUrls: ['./mark-guideline.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MarkGuidelineComponent {
  @Input() about: any;
  @Input() image: any;
  listOne: any;
  listTwo: any;
  baseUrl = environment.baseUrl;

  constructor(private imageService: ImageService) {}

  ngOnInit() {
    if (this.image) {
      this.listOne = this.image.cmg_sec_two_list_sec_one;
      this.listTwo = this.image.cmg_sec_two_list_sec_two;
    }
  }


  onClickDataOneDownload(dataId: any) {
    const url = this.listOne.find((pid: any) => pid.id == dataId);
    if (url) {
      const imageUrl = this.baseUrl + url.downloadImage;
      this.imageService.downloadImage(imageUrl).subscribe(blob => {
        const anchor = document.createElement('a');
        const objectUrl = URL.createObjectURL(blob);
        anchor.href = objectUrl;
        anchor.download = url.title || 'downloaded-image';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(objectUrl);
      });
    }
  }


  onClickDataTwoDownload(dataId: any) {
    const url = this.listTwo.find((pid: any) => pid.id == dataId);
    if (url) {
      const imageUrl = this.baseUrl + url.downloadImage;
      this.imageService.downloadImage(imageUrl).subscribe(blob => {
        const anchor = document.createElement('a');
        const objectUrl = URL.createObjectURL(blob);
        anchor.href = objectUrl;
        anchor.download = url.title || 'downloaded-image';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(objectUrl);
      });
    }
  }

}
