import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { PopupContactComponent } from '../popup-contact/popup-contact.component';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { ContactModel } from 'src/app/models/contact.model';
import { HttpService } from 'src/app/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-download-brochure',
  templateUrl: './download-brochure.component.html',
  styleUrls: ['./download-brochure.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DownloadBrochureComponent {
  @Input() secSix: any;
  baseUrl = environment.baseUrl;
  contactFormUrl = '/ContactForm_api'
  newContact: ContactModel = {
    f_name: '',
    l_name: '',
    email: '',
    phone: '',
    message: ''
  }

  constructor(public dialog: MatDialog, private http: HttpService, private snackBar: MatSnackBar) { }

  openDialog() {
    const dialogRef = this.dialog.open(PopupContactComponent, {
      maxWidth: '600px',
      maxHeight: '800px',
      width: '95%',
      data: { name: '', email: '', phone: '' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.newContact = result;
        this.http.post(this.contactFormUrl, this.newContact).subscribe((res: any) => {
          let response = res;
          this.snackBar.dismiss();
          this.snackBar.open('Thank you for submitting your details. Our team will share you updated brochure to your gmail.', 'Okay', {duration: 4000});
        })
      }
    });
  }
}
