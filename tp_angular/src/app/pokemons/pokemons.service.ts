import { Injectable } from "@angular/core";
import { Pokemon } from "./donnees-pokemons/pokemon";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { catchError, Observable, of, tap, switchMap } from "rxjs";

@Injectable({ providedIn: 'root' })
export class PokemonsService {

  loading: boolean = false;
  

  private pokemonsUrl = 'api/pokemons';

  constructor(private http: HttpClient) {}

  private handleError<T>(operation = "operation", result?: T) {
    return (error: any): Observable<T> => {
      console.error(error);
      console.log(`${operation} failed: ${error.message}`);
      this.loading = false; 
      return of(result as T);
    };
  }

  private log(log: string) {
    console.info(log);
  }

  getPokemons(): Observable<Pokemon[]> {
    this.loading = true;

    return this.http.get<Pokemon[]>(this.pokemonsUrl).pipe(
      tap(_ => {
        this.log("fetched pokemons");
        this.loading = false;
      }),
      catchError(this.handleError("getPokemons", []))
    );
  }

  getPokemon(id: number): Observable<Pokemon> {
    this.loading = true;

    const url = `${this.pokemonsUrl}/${id}`;
    return this.http.get<Pokemon>(url).pipe(
      tap(_ => {
        this.log(`fetched pokemon id=${id}`);
        this.loading = false;
      }),
      catchError(this.handleError<Pokemon>(`getPokemon id=${id}`))
    );
  }

  updatePokemon(pokemon: Pokemon): Observable<Pokemon> {
    this.loading = true;

    const httpOptions = {
      headers: new HttpHeaders({ 'content-type': 'application/json' })
    };

    return this.http.put<Pokemon>(this.pokemonsUrl, pokemon, httpOptions).pipe(
      tap(_ => {
        this.log(`updated pokemon id=${pokemon.id}`);
        this.loading = false;
      }),
      catchError(this.handleError<Pokemon>(`updatePokemon id=${pokemon.id}`))
    );
  }

  deletePokemon(pokemon: Pokemon): Observable<Pokemon> {
    this.loading = true;

    const httpOptions = {
      headers: new HttpHeaders({ 'content-type': 'application/json' })
    };
    const url = `${this.pokemonsUrl}/${pokemon.id}`;

    return this.http.delete<Pokemon>(url, httpOptions).pipe(
      tap(_ => {
        this.log(`deleted pokemon id=${pokemon.id}`);
        this.loading = false;
      }),
      catchError(this.handleError<Pokemon>(`deletePokemon id=${pokemon.id}`))
    );
  }

  addPokemon(pokemon: Pokemon): Observable<Pokemon> {
    this.loading = true;

    return this.getPokemons().pipe(
      tap(all => {
        const maxId = all.length > 0 ? Math.max(...all.map(p => p.id)) : 0;
        pokemon.id = maxId + 1;
      }),
      switchMap(() =>
        this.http.post<Pokemon>(this.pokemonsUrl, pokemon).pipe(
          tap(_ => {
            this.log("pokemon added");
            this.loading = false;
          })
        )
      ),
      catchError(this.handleError<Pokemon>("addPokemon"))
    );
  }

  getPokemonTypes(): string[] {
    return ['Plante', 'Feu', 'Eau', 'Insecte', 'Normal', 'Electrik', 'Poison', 'Fée', 'Vol'];
  }

  searchPokemons(term: string): Observable<Pokemon[]> {
    if (!term.trim()) {
      return of([]);
    }

    this.loading = true;

    return this.http.get<Pokemon[]>(`${this.pokemonsUrl}/?name=${term}`).pipe(
      tap(_ => {
        this.log(`found pokemons matching "${term}"`);
        this.loading = false;
      }),
      catchError(this.handleError<Pokemon[]>("searchPokemons", []))
    );
  }
}
