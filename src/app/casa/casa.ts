import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-casa',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './casa.html',
  styleUrl: './casa.css'
})
export class Casa implements OnInit {

  constructor(private renderer: Renderer2, private el: ElementRef) { }

  ngOnInit(): void {
    this.createFloatingParticles();
    this.setupVoteButtons();
    this.setupMainButton();
    this.setupSmoothScroll();
  }

  createFloatingParticles(): void {
    const particlesContainer = this.el.nativeElement.querySelector('#particles');
    if (!particlesContainer) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
      const particle = this.renderer.createElement('div');
      this.renderer.addClass(particle, 'particle');

      const size = Math.random() * 4 + 2;
      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      const duration = Math.random() * 20 + 10;
      const delay = Math.random() * 5;

      this.renderer.setStyle(particle, 'width', `${size}px`);
      this.renderer.setStyle(particle, 'height', `${size}px`);
      this.renderer.setStyle(particle, 'left', `${posX}%`);
      this.renderer.setStyle(particle, 'top', `${posY}%`);
      this.renderer.setStyle(particle, 'animation', `float ${duration}s ease-in-out ${delay}s infinite`);

      this.renderer.appendChild(particlesContainer, particle);
    }
  }

  setupVoteButtons(): void {
    const voteButtons = this.el.nativeElement.querySelectorAll('.vote-btn');
    voteButtons.forEach((button: HTMLElement) => {
      this.renderer.listen(button, 'click', () => {
        const notification = this.renderer.createElement('div');
        notification.innerHTML = 'Voto registado com sucesso!';
        this.renderer.setStyle(notification, 'position', 'fixed');
        this.renderer.setStyle(notification, 'bottom', '100px');
        this.renderer.setStyle(notification, 'right', '20px');
        this.renderer.setStyle(notification, 'background', '#10B981');
        this.renderer.setStyle(notification, 'color', 'white');
        this.renderer.setStyle(notification, 'padding', '15px 20px');
        this.renderer.setStyle(notification, 'border-radius', '10px');
        this.renderer.setStyle(notification, 'z-index', '1000');
        this.renderer.setStyle(notification, 'box-shadow', '0 4px 20px rgba(16, 185, 129, 0.3)');
        this.renderer.setStyle(notification, 'animation', 'slideUp 0.5s ease-out');

        this.renderer.appendChild(document.body, notification);

        setTimeout(() => {
          this.renderer.setStyle(notification, 'animation', 'fadeIn 0.5s ease-out reverse');
          setTimeout(() => {
            this.renderer.removeChild(document.body, notification);
          }, 500);
        }, 3000);
      });
    });
  }

  setupMainButton(): void {
    const mainButton = this.el.nativeElement.querySelector('.glow-button');
    if (mainButton) {
      this.renderer.listen(mainButton, 'mouseenter', () => {
        this.renderer.setStyle(mainButton, 'box-shadow', '0 0 40px rgba(96, 165, 250, 0.8)');
      });

      this.renderer.listen(mainButton, 'mouseleave', () => {
        this.renderer.setStyle(mainButton, 'box-shadow', '0 0 30px rgba(96, 165, 250, 0.6)');
      });
    }
  }

  setupSmoothScroll(): void {
    const anchors = this.el.nativeElement.querySelectorAll('a[href^="#"]');
    anchors.forEach((anchor: HTMLAnchorElement) => {
      this.renderer.listen(anchor, 'click', (e: Event) => {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }
}
