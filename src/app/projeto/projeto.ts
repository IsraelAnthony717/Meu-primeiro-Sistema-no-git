import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-projeto',
  templateUrl: './projeto.html',
  styleUrls: ['./projeto.css']
})
export class ProjetoComponent implements OnInit {
  ngOnInit(): void {
    console.log('Civic Portal loaded');
  }
}
