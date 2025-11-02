import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SelectedPokemonService {
  selectedPokemonId = signal<number>(0);
  
  setId(id: number) {
    this.selectedPokemonId.set(id);

  }
  getId(): number {
    return this.selectedPokemonId();
  }
}
