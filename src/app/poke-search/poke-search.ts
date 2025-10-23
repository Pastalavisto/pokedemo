import { Component } from '@angular/core';
import { Pokemon } from '../pokemon';

@Component({
  selector: 'app-poke-search',
  standalone: false,
  templateUrl: './poke-search.html',
  styleUrl: './poke-search.css',
})
export class PokeSearch {
  onPokemonSelected() {
    console.log(this.selectedPokemon);
    throw new Error('Method not implemented.');
  }
  id: string = '';
  pokemons: Pokemon[] = new Array(new Pokemon("1", "Pika"), new Pokemon("2", "Bulbi"));
  selectedPokemon: Pokemon | undefined;
  nameFilter: string = "";
}
