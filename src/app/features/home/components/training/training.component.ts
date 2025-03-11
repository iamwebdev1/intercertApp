import { Component } from '@angular/core';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.scss']
})
export class TrainingComponent {
  baseUrl = environment.baseUrl;
}
