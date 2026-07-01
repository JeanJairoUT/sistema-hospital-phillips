import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { ProductoListComponent } from './components/producto-list/producto-list';
import { ProductoFormComponent } from './components/producto-form/producto-form';

export const routes: Routes = [
  // 1. Si el usuario entra a la raíz, lo mandamos directo al Login
  { path: '', redirectTo: 'login', pathMatch: 'full' },
    
  // 2. Ruta para la pantalla de Login
  { path: 'login', component: LoginComponent },
  
  // 3. Ruta para el listado del Tarifario (Vea Recepción o Admin)
  { path: 'productos', component: ProductoListComponent },
  
  // 4. Ruta para el formulario del CRUD (Exclusivo Admin)
  { path: 'productos/gestion', component: ProductoFormComponent },
  
  // 5. Comodín: si escriben cualquier otra ruta que no exista, al Login
  { path: '**', redirectTo: 'login' }
];