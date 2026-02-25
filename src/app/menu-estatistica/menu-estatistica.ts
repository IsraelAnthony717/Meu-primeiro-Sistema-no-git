/*import { Component, OnInit } from '@angular/core';
import { MenuEstatisticaService } from '../services/menu-estatistica.service';
import { UserProfile } from '../models/user-profile.model';

@Component({
  selector: 'app-menu-estatistica',
  templateUrl: './menu-estatistica.html',
  styleUrls: ['./menu-estatistica.css']
})
export class MenuEstatisticaComponent implements OnInit {
  userProfile?: UserProfile;

  constructor(private menuService: MenuEstatisticaService) { }

  ngOnInit(): void {
    this.menuService.getUserProfile().subscribe(profile => {
      this.userProfile = profile;
    });
  }

  onLogout(): void {
    this.menuService.logout().subscribe(() => {
      // Lógica pós-logout (ex: redirecionar para login)
    });
  }
}
*/
