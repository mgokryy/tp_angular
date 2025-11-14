import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { Router } from '@angular/router';
import { PokemonsService } from '../pokemons.service';
import { PokemonTypeColor } from '../pipes/pokemon-type-color.pipe';
import { SpinnerComponent } from '../spinner/spinner.component';




@Component({
  standalone: true,
  selector: 'form-add-pokemon',
  templateUrl: './form-add-pokemon.component.html',
  imports: [CommonModule, FormsModule, PokemonTypeColor, SpinnerComponent]
})
export class FormAddPokemonComponent implements OnInit {

  @Input() pokemon!: Pokemon;

  types: string[] = [];
  rarityList = ['*', '**', '***', '****'];

  constructor(
    private router: Router,
    public pokemonsService: PokemonsService
  ) {}

  ngOnInit(): void {
    this.types = this.pokemonsService.getPokemonTypes();

    // Si aucune rareté définie, on met une par défaut
    if (!this.pokemon.rarity) {
      this.pokemon.rarity = '*';
    }
  }

  hasType(type: string): boolean {
    return this.pokemon.types.includes(type);
  }

  selectType(event: any, type: string) {
    const checked = event.target.checked;

    if (checked) {
      this.pokemon.types.push(type);
    } else {
      this.pokemon.types = this.pokemon.types.filter(t => t !== type);
    }
  }

  // 🎯 NOUVELLE VERSION — une seule rareté
  selectRarity(event: any, rarity: string) {
    if (event.target.checked) {
      this.pokemon.rarity = rarity;
    }
  }

  hasRarity(rarity: string): boolean {
    return this.pokemon.rarity === rarity;
  }

  onSubmit() {
    this.pokemonsService.addPokemon(this.pokemon).subscribe(() => {
      this.router.navigate(['/pokemon/all']);
    });
  }
}
