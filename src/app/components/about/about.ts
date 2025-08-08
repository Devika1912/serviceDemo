import { Component } from '@angular/core';
import { Greetings } from '../../service/greetings';
 
@Component({
  selector: 'app-about',
  standalone:true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  _greetingObj:Greetings;
  constructor(_greetingsREF:Greetings){
    this._greetingObj = _greetingsREF;
  }
 
}