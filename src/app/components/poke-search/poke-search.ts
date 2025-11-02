import { Component, OnInit } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { PokeApiService } from '../../services/poke-api-service';
import { SelectedPokemonService } from '../../services/selected-pokemon-service';

@Component({
  selector: 'app-poke-search',
  standalone: false,
  templateUrl: './poke-search.html',
  styleUrl: './poke-search.css',
})
export class PokeSearch implements OnInit {
  id: number = 0;
  pokemons: Pokemon[] = [];
  nameFilter: string = "";

  constructor(private pokeApiService: PokeApiService, private selectedPokemonService: SelectedPokemonService) { }

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons() {
    this.pokeApiService.getPokemons().subscribe({
      next: (data) => { this.pokemons = data; console.log(data) },
      error: (err) => console.error('Erreur de chargement des pokémons', err)
    })
  }

  onPokemonSelected(id: number) {
    this.selectedPokemonService.setId(id)
  }

}
