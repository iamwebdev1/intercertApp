import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ContactModel } from 'src/app/models/contact.model';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-popup-contact',
  templateUrl: './popup-contact.component.html',
  styleUrls: ['./popup-contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PopupContactComponent {
  categories: ContactModel[] = [];
  baseUrl = environment.baseUrl;
  constructor(
    public dialogRef: MatDialogRef<PopupContactComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ContactModel,
    private httpService: HttpService
  ) { }

  ngOnInit(): void {
   
  }
  closeDialog(): void {
    this.dialogRef.close();
  }
}
