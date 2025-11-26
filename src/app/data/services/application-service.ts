import {HttpClient} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {Payment} from '../model/Payment';
import {Observable} from 'rxjs';
import {Application} from '../model/Application';


@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  httpClient = inject(HttpClient);

  public getAllApplications() {
    return this.httpClient.get<Application[]>('/api/applications');
  }
}
