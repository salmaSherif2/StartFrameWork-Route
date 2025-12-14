import { Component } from '@angular/core';
import { log } from 'node:console';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {

  items:string[]=["/images/poert1.png","/images/port2.png","/images/port3.png"];

  numRow:number[]=[1,2];

  flag:boolean=true;

  itemClicked:string=''

  sayHi(imgClicked:any)
  {

    this.flag=false;
    console.log(imgClicked);
    this.itemClicked=imgClicked;

  }

ChangeFlage(){
this.flag=true;
console.log(this.flag);

}

}
