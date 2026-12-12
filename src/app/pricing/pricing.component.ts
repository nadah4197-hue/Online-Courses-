import { Component } from '@angular/core';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css'
})
export class PricingComponent {
    
  selected : string= 'AI'
  arr=[ "front end", "computer science", "AI"]

  selectcategory( cat: string){
    this.selected= cat
    this.messagefromchild = ''
  }

  messagefromchild = ' '
}
