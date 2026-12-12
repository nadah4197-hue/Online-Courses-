import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent implements OnChanges {

  @Input() category: string =''

  products= [
        
    {
      name: "java, c++, OOP",
      cat: "computer science",
      price: "220$"
    },

    {
      name: "SQL, Data structure",
      cat: "computer science",
      price: "220$"
    },

    {
      name: "HTML, C++, angular",
      cat: "front end",
      price: "230$"
    },

    {
      name: "HTML, C++, react",
      cat: "front end",
      price: "240$"
    },

    {
      name: "python, ML, DL",
      cat: "AI",
      price: "340$"
    },
    
    {
      name: "computer vision, image processing",
      cat: "AI",
      price: "540$"
    },


  ]
    
  filter = this.products
  ngOnChanges(){

    this.filter=this.products.filter(p => !this.category || p.cat === this.category)
  }
     
   message: string =' hellow from child'
  @Output() eventt= new EventEmitter<string>()

  senddata( data:string ){
     
    this.eventt.emit(data)

  }


}
