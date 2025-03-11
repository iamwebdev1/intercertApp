import { Component, OnInit, AfterViewInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import {
  trigger,
  style,
  animate,
  keyframes,
  transition
} from '@angular/animations';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-approach',
  templateUrl: './approach.component.html',
  styleUrls: ['./approach.component.scss'],
  animations: [
    trigger('rotatedState', [
      transition('* => rotating', [
        animate('30s linear', keyframes([
          style({ transform: 'rotate(0deg)', offset: 0 }),
          style({ transform: 'rotate(360deg)', offset: 1 })
        ]))
      ])
    ])
  ],
})
export class ApproachComponent implements OnInit, AfterViewInit {
  state = 'rotating';
  approachUrl = '/ApproachStep_api';
  approach: any;
  hoverTimeout: any;
  approch1: any;
  approch2: any;
  approch3: any;
  approch4: any;
  One = false;
  Two = false;
  Three = false;
  Four = false;
  baseUrl = environment.baseUrl;
  
  constructor(private http: HttpService, private loader: LoaderService) { }

  ngOnInit() {
    this.onLoadApproach();
    this.startRotationAnimation();
  }

  ngAfterViewInit() {
    this.state = 'rotating';
  }

  onLoadApproach() {
    this.loader.show();
    this.http.get(this.approachUrl).subscribe(response => {
      this.approach = response;
      this.approch1 = this.approach[0];
      this.approch2 = this.approach[1];
      this.approch3 = this.approach[2];
      this.approch4 = this.approach[3];
      this.loader.hide();
    });
  }

  onMouseOver(id: any) {
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      const productHover = this.approach.find((item: any) => item.id === id);
      if (productHover) {
        productHover.hover = true;
      }
    }, 0);
  }

  onMouseOut(id: any) {
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      const productHover = this.approach.find((item: any) => item.id === id);
      if (productHover) {
        productHover.hover = false;
      }
    }, 0);
  }

  startRotationAnimation() {
    this.state = 'rotating';
 
    setTimeout(() => {
      this.Two = true;
    }, 10000);
 
    setTimeout(() => {
      this.Two = false;
    }, 14000);
 
    setTimeout(() => {
      this.Three = true;
    }, 15000);
 
    setTimeout(() => {
      this.Three = false;
    }, 21000);
 
    setTimeout(() => {
      this.Four = true;
    }, 23000);
 
    setTimeout(() => {
      this.Four = false;
    }, 29000);
 
    setTimeout(() => {
      this.One = true;
    }, 2000);
 
    setTimeout(() => {
      this.One = false;
    }, 7000);
 
    setTimeout(() => {
      this.state = 'void';
      setTimeout(() => {
        this.state = 'rotating';
        this.startRotationAnimation();
      }, 0);
    }, 30000);
  }
}
