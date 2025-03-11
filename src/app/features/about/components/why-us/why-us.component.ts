import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-why-us',
  templateUrl: './why-us.component.html',
  styleUrls: ['./why-us.component.scss']
})
export class WhyUsComponent {
  url = '/WhyUs_api';
  baseUrl = environment.baseUrl;
  data: any;

  chooseus = [
    {
      id: "1",
      img: "assets/images/about/choose1.svg",
      heading: "Comprehensive and Customized Services",
      info: "INTERCERT offers a wide range of customized services to meet the specific needs of diverse industries, ensuring each client receives precisely what they need for their unique requirements."
    },
    {
      id: "2",
      img: "assets/images/about/choose2.svg",
      heading: "Global Recognition and Credibility",
      info: "With internationally recognized certifications, INTERCERT provides credentials that are trusted and respected worldwide, enhancing your organization's reputation and marketability."
    },
    {
      id: "3",
      img: "assets/images/about/choose3.svg",
      heading: "Process-Centric Expertise",
      info: "Our team of experts focuses on a process-centric approach, ensuring that all certification procedures are efficient, thorough, and aligned with the best industry practices."
    },
    {
      id: "4",
      img: "assets/images/about/choose4.svg",
      heading: "Exceptional Customer Support",
      info: "INTERCERT is dedicated to providing outstanding customer support, offering prompt and reliable assistance throughout the certification process, and making the experience smooth and stress-free for our clients."
    },
    {
      id: "5",
      img: "assets/images/about/choose5.svg",
      heading: "Accurate and Reliable Assessments",
      info: "INTERCERT provides accurate and reliable assessments through rigorous evaluation methods and skilled evaluators, ensuring certification processes inspire confidence in both clients and stakeholders"
    }
  ]

  constructor(private http: HttpService) { }


  ngOnInit() {
    this.loadWhyUs()
  }


  loadWhyUs() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }



}
