import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { FormAddPokemonComponent } from './form-add-pokemon.component';


@Component({
  standalone: true,
  selector: 'add-pokemon',
  templateUrl: './add-pokemon.component.html',
  imports: [
    CommonModule,
    FormAddPokemonComponent
  ]
})
export class AddPokemonComponent {
  pokemon: Pokemon = new Pokemon();  // Nouveau Pokémon vide
}
