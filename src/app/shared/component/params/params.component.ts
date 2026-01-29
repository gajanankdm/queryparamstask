import { Component, OnInit } from '@angular/core';
import { ParamService } from '../../services/params.service';

@Component({
  selector: 'app-params',
  templateUrl: './params.component.html',
  styleUrls: ['./params.component.scss']
})
export class ParamsComponent implements OnInit {
alldata!:any
  constructor( private paramsService:ParamService) { }

  ngOnInit(): void {
  }

  enterdata(event: any) {

  const params = event.target.value.trim().toLowerCase();

  this.paramsService.fetchdata(params).subscribe(data=>{
    this.alldata=data
  })


  }
}
