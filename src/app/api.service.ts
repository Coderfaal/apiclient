import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Loan } from '../Loan';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor( private http:HttpClient)  { }

private readonly baseUrl = 'http://localhost:9999/loan/api/v1.0'


  getLoanById(lid :any ) :Observable<Loan>{
//const url = `${this.baseUrl}/fetch/${lid}`;
const url = "http://localhost:9999/loan/api/v1.0/fetch/${lid}";
return this.http.get<Loan>(url);

  }
  getAllLoan( ):Observable<Loan[]>{
     //const url = `${this.baseUrl}/all`;
const url = "http://localhost:9999/loan/api/v1.0/all";
    return this.http.get<Loan[]>(url);
  }
}



