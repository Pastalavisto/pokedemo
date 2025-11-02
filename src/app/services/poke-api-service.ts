// src/app/services/pokemon.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Pokemon } from '../models/pokemon.model';

export interface PokedexResponse {
  pokemon_entries: PokemonEntry[];
}

export interface PokemonEntry {
  entry_number: number;
  pokemon_species: {
    name: string;
    url: string;
  };
}

@Injectable({
  providedIn: 'root' 
})
export class PokeApiService {
  private apiUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) { }

  getPokemons(): Observable<Pokemon[]> {
    return this.http.get<PokedexResponse>(`${this.apiUrl}/pokedex/1`).pipe(
      map((response) =>
        response.pokemon_entries.map((entry) => ({
          id: entry.entry_number,
          name: entry.pokemon_species.name,
          url: entry.pokemon_species.url,
        }))
      )
    );
  }


  // 🔹 Récupérer un Pokémon par son nom ou son id
  getPokemonByName(name: string): Observable<Pokemon> {
    return this.http.get<any>(`${this.apiUrl}/pokemon/${name}`);
  }

  getPokemonById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/pokemon/${id}`);
  }
}
