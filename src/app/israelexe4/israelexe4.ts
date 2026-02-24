import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-israelexe4',
  imports: [CommonModule],
  templateUrl: './israelexe4.html',
  styleUrl: './israelexe4.css'
})
export class Israelexe4 {

  // Variável para exibir ou ocultar o quadrado
  exibir:boolean = true;

  //Função para exibir ou ocultar o quadrado
  acao(){
    if(this.exibir === true){
      this.exibir = false;
    }else{
      this.exibir = true;
    }
  }
}
