import { Component, OnInit, Input } from "@angular/core"; 
import { Pokemon } from "../donnees-pokemons/pokemon";
import { FormsModule } from "@angular/forms";
import { PokemonTypeColor } from "../pipes/pokemon-type-color.pipe";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { PokemonsService } from "../pokemons.service";
import { SpinnerComponent } from '../spinner/spinner.component';

@Component({
  standalone: true,
  selector: 'form-pokemon',
  templateUrl: "./form-pokemon.component.html",
  imports: [
    CommonModule,
    FormsModule,
    PokemonTypeColor,
    SpinnerComponent
  ]
})
export class FormPokemonComponent implements OnInit {

  @Input() pokemon: any;

  types: any = [];
  rarityList: string[] = ['*', '**', '***', '****']; 

  constructor(
    private router: Router,
    public pokemonsService: PokemonsService
  ) {}

  ngOnInit(): void {
    this.types = this.pokemonsService.getPokemonTypes();
  }

  hasType(type: string): boolean {
    return this.pokemon.types.indexOf(type) > -1;
  }

  isTypeValid(type: string): boolean {
    if (this.pokemon.types.length === 1 && this.hasType(type)) {
      return false;
    }
    if (this.pokemon.types.length >= 3 && !this.hasType(type)) {
      return false;
    }
    return true;
  }

  selectType($event: any, type: string) {
    let checked = $event.target.checked;

    if (checked) {
      this.pokemon.types.push(type);
    } else {
      let index = this.pokemon.types.indexOf(type);
      if (index > -1) {
        this.pokemon.types.splice(index, 1);
      }
    }
  }

  hasRarity(r: string): boolean {
    return this.pokemon.rarity.indexOf(r) > -1;
  }

  selectRarity(event: any, r: string) {
    const checked = event.target.checked;

    if (checked) {
      if (!this.pokemon.rarity.includes(r)) {
        this.pokemon.rarity.push(r);
      }
    } else {
      const index = this.pokemon.rarity.indexOf(r);
      if (index > -1) {
        this.pokemon.rarity.splice(index, 1);
      }
    }
  }

  onSubmit(): void {
  
    // Vérification : nom
    if (!this.pokemon.name || this.pokemon.name.trim().length < 3) {
      alert("Le nom doit contenir au moins 3 caractères.");
      return;
    }

    // Vérification : image
    const urlPattern = /^https?:\/\/.+/;
    if (!this.pokemon.picture || !urlPattern.test(this.pokemon.picture)) {
      alert("L'URL de l'image est invalide.");
      return;
    }

    // Vérification : HP
    if (this.pokemon.hp < 1 || this.pokemon.hp > 999) {
      alert("Les HP doivent être entre 1 et 999.");
      return;
    }

    // Vérification : CP
    if (this.pokemon.cp < 1 || this.pokemon.cp > 99) {
      alert("Les CP doivent être entre 1 et 99.");
      return;
    }

    // Vérification : types
    if (this.pokemon.types.length < 1) {
      alert("Le Pokémon doit avoir au moins 1 type.");
      return;
    }
    if (this.pokemon.types.length > 3) {
      alert("Le Pokémon ne peut pas avoir plus de 3 types.");
      return;
    }

    // Vérification : Rareté
    if (this.pokemon.rarity.length < 1) {
      alert("Tu dois sélectionner au moins une rareté.");
      return;
    }

    // SI tous les tests sont OK, on ajoute !
    this.pokemonsService.addPokemon(this.pokemon).subscribe(() => {
      this.router.navigate(['/pokemon/all']); 
    });

    this.pokemonsService.updatePokemon(this.pokemon).subscribe(() => {
      this.router.navigate(['pokemon/', this.pokemon.id]);
    });

  }


}
