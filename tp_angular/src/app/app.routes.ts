import { Routes } from '@angular/router';
import { PokemonsComponentTs } from './pokemons/list-pokemons/pokemons.component';
import { DetailPokemonComponent } from './pokemons/detail-pokemon/detail-pokemon.component';
import { EditPokemonComponent } from './pokemons/edit-pokemon/edit-pokemon.component';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './auth/auth.guard';


export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'pokemon/all', pathMatch: 'full' }, //url par défaut 
  { path: 'pokemon/all', canActivate: [authGuard] ,loadComponent: () =>  PokemonsComponentTs },
  { path: 'pokemon/add', canActivate: [authGuard], loadComponent: () => import('./pokemons/add-pokemon/add-pokemon.component').then(m => m.AddPokemonComponent) },
  { path: 'pokemon/edit/:id', canActivate: [authGuard], loadComponent: () => import('./pokemons/edit-pokemon/edit-pokemon.component').then(m => m.EditPokemonComponent) },
  { path: 'pokemon/:id', canActivate: [authGuard], loadComponent: () => import('./pokemons/detail-pokemon/detail-pokemon.component').then(m => m.DetailPokemonComponent) },
  { path: '**', canActivate: [authGuard], loadComponent: () => import('./pokemons/not-found/not-found.component').then(m => m.NotFoundComponent) },
  
  




];

