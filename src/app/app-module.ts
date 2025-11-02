import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormsModule } from '@angular/forms';
import { PokeSearch } from './components/poke-search/poke-search';
import { FilterPokemonPipe } from './pipes/filter-pokemon-pipe';
import { MatFormField, MatInputModule, MatLabel } from "@angular/material/input";
import { MatFormFieldModule } from '@angular/material/form-field';
import { PokeApiService } from './services/poke-api-service';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { PokeDisplayer } from './components/poke-displayer/poke-displayer';
import { SelectedPokemonService } from './services/selected-pokemon-service';


@NgModule({
  declarations: [App, PokeSearch, FilterPokemonPipe, PokeDisplayer],
  imports: [BrowserModule, AppRoutingModule, FormsModule, MatFormFieldModule, MatInputModule],
  providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection(), provideHttpClient(withInterceptorsFromDi()), PokeApiService, SelectedPokemonService],
  bootstrap: [App],
})
export class AppModule { }
