import { Component, OnInit } from '@angular/core';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { CommonModule, DatePipe } from '@angular/common';
import { BorderCardDirective } from '../directives/border-card.directive';
import { PokemonTypeColor } from '../pipes/pokemon-type-color.pipe';
import { Router } from '@angular/router';
import { PokemonsService } from '../pokemons.service';
import { SearchPokemonComponent } from '../search-pokemon/search-pokemon.component';
import { PokemonRarityPipe } from '../pipes/pokemonRarity.pipe';
import { RouterModule } from '@angular/router';
import { RarityColorDirective } from '../directives/rarity-color.directive';
import { SpinnerComponent } from '../spinner/spinner.component';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'list-pokemons',
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
    BorderCardDirective,
    PokemonTypeColor,
    PokemonRarityPipe,
    SearchPokemonComponent,
    RouterModule,
    RarityColorDirective,
    SpinnerComponent,
  ],
  templateUrl: './pokemons.component.html',
})
export class PokemonsComponentTs implements OnInit {

  pokemons: Pokemon[] = [];
  selectedRarity: string = 'all';
  selectedType: string = 'all';
  types: string[] = [];

  constructor(
    private router: Router,
    public pokemonService: PokemonsService
  ) {}

  ngOnInit(): void {
    this.pokemonService.getPokemons().subscribe(pokemons => {
      this.pokemons = pokemons;
    });

    this.types = this.pokemonService.getPokemonTypes();
  }

  selectPokemon(pokemon: Pokemon) {
    const link = ['/pokemon', pokemon.id];
    this.router.navigate(link);
  }

  get filteredPokemons(): Pokemon[] {
    return this.pokemons
      .filter(p =>
        this.selectedRarity === 'all' ||
        p.rarity?.trim() === this.selectedRarity.trim()
      )
      .filter(p =>
        this.selectedType === 'all' ||
        p.types.includes(this.selectedType)
      );
  }

}
