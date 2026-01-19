
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';


import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-dashboard glassmorphism">
      <h2>Panel de Administración</h2>
      <div class="stats">
        <p>Total de usuarios: {{ users.length }}</p>
        <!-- Aquí podrías agregar más estadísticas -->
      </div>

      <h3>Usuarios Registrados</h3>
      <table>
        <thead>
          <tr><th>Email</th><th>Rol</th></tr>
        </thead>
        <tbody>
          @for (user of users; track user.email) {
            <tr>
              <td>{{ user.email }}</td>
              <td>{{ user.role }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      padding: 30px;
      margin: 20px;
    }
    .glassmorphism {
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 20px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }
    th, td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid rgba(255,255,255,0.3);
    }
    .stats {
      margin-bottom: 20px;
      font-size: 1.1em;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  users: { email: string; role: string }[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    
    if (!this.authService.isAdmin()) {
      
    }
    this.users = this.authService.getAllUsers();
  }
}
