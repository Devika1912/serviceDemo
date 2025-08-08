import { Injectable } from '@angular/core';
 
@Injectable({
  providedIn: 'root'
})
export class Greetings {
 
  cartValue =0;
  developerName = 'Deepanshi'
 
  // greetings(){
  //   alert('Hello and welcome to our store'+ this.developerName)
  // }
  greetings(){
    alert("Hello "+this.developerName)
  }
  // addToCart()
  // {
  //   this.cartValue = this.cartValue+1;
  // }
}