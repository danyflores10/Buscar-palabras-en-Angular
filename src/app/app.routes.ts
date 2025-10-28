import { Routes } from '@angular/router';
import { ListaPalabrasComponent } from './features/lista-palabras/lista-palabras'; // OJO: sin ".component"

export const routes: Routes = [
  { path: '', redirectTo: 'lista', pathMatch: 'full' },   // raíz redirige a /lista
  { path: 'lista', component: ListaPalabrasComponent },   // tu pantalla
  { path: '**', redirectTo: 'lista' }                     // cualquier otra ruta → /lista
];
