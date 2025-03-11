import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  baseUrl = environment.baseUrl

  constructor(private http: HttpClient) { }

  get(url: string) {
    return this.http.get(this.baseUrl + url)
  }

  post(url: string, data: any) {
    return this.http.post(this.baseUrl + url, data)
  }
}


