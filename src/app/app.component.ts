import { Component, OnInit } from '@angular/core'; // 🌟 補上 OnInit 讓生命週期不報錯
import { WeatherApiService } from './services/weather-api.service'; // 🌟 關鍵修正：引進新外送員的路徑與名稱！

@Component({
  selector: 'app-root',
  standalone: true, // 現代 Angular 必備
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  title = 'weatherForecast';
  WantLocations!: any;
  chooseLocationName!: string;
  WantOption!: any;
  selectedOption!: any;
  timeDataOption!: any;
  realTime!: any;

  // 🌟 關鍵修正：建構式改用新的外送員類別 WeatherApiService
  constructor(private weatherApiService: WeatherApiService) { }

  ngOnInit(): void {
    // 🌟 關鍵修正：改呼叫新外送員裡面的 getApi 函式（請確認妳 service 裡是用 getApi 這個名字喔！）
    this.weatherApiService.getApi('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-C62C82EB-20FD-4A6F-AECB-1AD32BD70CC1')
      // 訂閱:非同步等待資料 是用來等待api回應我res以後再去做處理
      // res是自己取名的區域變數 用來存取Api回應的內容 所有呼叫api資料的動作都要包在訂閱裡面
      .subscribe((res: any) => {
        console.log(res.records.Locations);
        for (let data of res.records.Locations) {
          console.log(data.Location);
          this.WantLocations = data.Location;
          // 移到html頁面開始印出來38包資料的內容 但我可以利用.key去指定我只要印出38包之中的區域名稱就好
          // 透過this.將我抓到的38包資料從區域變數變成全域變數
        }
      });
  }

  chooseLocation(WantLocation: any) {
    console.log(WantLocation);
    this.chooseLocationName = WantLocation.LocationName;
    this.WantOption = WantLocation.WeatherElement;
    // LocationName跟WeatherElement是同一層的key 為了不要浪費事件繫結得到的進度 預先多設一個全域變數將elementname也留下來

    // 💡 防呆：切換行政區時，把上一次點選的指標和資料清空，這樣第三步才不會時差錯亂
    this.selectedOption = null;
    this.timeDataOption = null;
  }

  chooseOptions(WantOption: any) {
    console.log(WantOption);
    // 🌟 完美咬合：把當前點選的指標存進全域變數，供應給 HTML 的第三步 @if 判斷！
    this.selectedOption = WantOption;
    this.timeDataOption = WantOption.Time;

    // ts後台中將所有的WeatherElement陣列都截流下來了 但使用者不知道這件事 他們只會看到我想給他看到的那一層資訊
    // 我將ts截流下來的整個陣列保留下來備用 然後從區域變數變成一個全域變數讓它可以有機會被我利用
  }
}
