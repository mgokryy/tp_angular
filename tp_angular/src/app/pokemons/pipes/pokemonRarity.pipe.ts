import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pokemonRarity',
  standalone: true
})
export class PokemonRarityPipe implements PipeTransform {

  transform(rarity: string): string {
    // rareté est déjà une chaîne : "*", "**", "***" ou "****"
    return rarity;
  }

}
