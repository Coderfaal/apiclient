import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { Loan } from '../../Loan';

@Component({
  selector: 'app-api',
  templateUrl: './api.component.html',
  styleUrl: './api.component.css'
})
export class ApiComponent {
onSubmit() {
throw new Error('Method not implemented.');
}

loan :Loan= new Loan();
loans :Loan [] =[];
lid ? :number;

  constructor(private apiService :ApiService){
    
  }
   
fetchLoanById(): void {
    if (!this.lid) return;
    this.apiService.getLoanById(this.lid).subscribe((loans) => {
      this.loan = loans;
    });
  }

  
 

fetchAllLoans(): void {
    this.apiService.getAllLoan().subscribe((loans) => {
      this.loans = loans;
    });
  }


  
}
