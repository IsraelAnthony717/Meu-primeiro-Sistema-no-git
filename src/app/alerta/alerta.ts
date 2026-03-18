import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-alerta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alerta.html',
  styleUrls: ['./alerta.css']
})
export class AlertaComponent {
  showModal = false;
  step: 'confirmation' | 'success' = 'confirmation';

  openModal(): void {
    this.showModal = true;
    this.step = 'confirmation'; // sempre começa na confirmação
  }

  closeModal(): void {
    this.showModal = false;
  }

  confirmVote(): void {
    this.step = 'success';
  }

  finish(): void {
    this.closeModal();
  }
}
