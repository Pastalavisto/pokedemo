import { Component, effect, signal } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { SelectedPokemonService } from '../../services/selected-pokemon-service';
import { PokeApiService } from '../../services/poke-api-service';

@Component({
  selector: 'app-poke-displayer',
  standalone: false,
  templateUrl: './poke-displayer.html',
  styleUrl: './poke-displayer.css'
})
export class PokeDisplayer {
  selectedPokemon = signal<Pokemon | undefined>(undefined);
  constructor(private pokeApiService: PokeApiService, private selectedPokemonService: SelectedPokemonService) {
    effect(() => {
      const id = this.selectedPokemonService.selectedPokemonId();
      if (id !== 0) {
        this.pokeApiService.getPokemonById(id).subscribe((data) => {
          this.selectedPokemon.set(data);
        });
      } else {
        this.selectedPokemon.set(undefined);
      }
    });
  }



}
