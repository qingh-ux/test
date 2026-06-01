import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // 🌟 記得引進對講機
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherApiService {

  // 🌟 建構式注入 HttpClient 對講機
  constructor(private http: HttpClient) { }

  // 🌟 必須叫 getApi，這樣前台 AppComponent 才能用 .getApi() 呼叫它！
  getApi(url: string): Observable<any> {
    return this.http.get(url);
  }
}
