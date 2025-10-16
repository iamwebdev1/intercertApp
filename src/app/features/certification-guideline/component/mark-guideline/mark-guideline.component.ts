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

  getImageUrl(path: string): string {
    // If it's an absolute URL (starts with http/https), use it directly
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    // Else, it's a relative path — prefix with baseUrl
    return this.baseUrl + path;
  }

  private downloadFromBlob(blob: Blob, filename: string) {
    const reader = new FileReader();
    reader.onload = () => {
      const base64data = reader.result as string;
      const anchor = document.createElement('a');
      anchor.href = base64data; // data: URL instead of blob:
      anchor.download = filename || 'downloaded-image';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    };
    reader.readAsDataURL(blob);
  }

  onClickDataOneDownload(dataId: any) {
    const url = this.listOne.find((pid: any) => pid.id == dataId);
    if (url) {
      const imageUrl = this.getImageUrl(url.downloadImage);
      this.imageService.downloadImage(imageUrl).subscribe(blob => {
        this.downloadFromBlob(blob, url.title);
      });
    }
  }

  onClickDataTwoDownload(dataId: any) {
    const url = this.listTwo.find((pid: any) => pid.id == dataId);
    if (url) {
      const imageUrl = this.getImageUrl(url.downloadImage);
      this.imageService.downloadImage(imageUrl).subscribe(blob => {
        this.downloadFromBlob(blob, url.title);
      });
    }
  }
}
