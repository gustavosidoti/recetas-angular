import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { RecetasService } from '../../services/recetas.service';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent implements OnInit {

  recetas: any[] = [];
  filtradas: any[] = [];

  texto = '';
  categoria = 'todas';

  pagina = 1;
  porPagina = 4;

  private isBrowser: boolean;

  constructor(
    private recetasService: RecetasService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // ⚠ Comprobar si estamos en el navegador
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.recetasService.getRecetas().subscribe(data => {
      this.recetas = data;
      this.aplicarFiltros();
    });
  }

  aplicarFiltros(): void {
    this.filtradas = this.recetas.filter(r => {
      const matchTexto =
        r.titulo.toLowerCase().includes(this.texto.toLowerCase());

      const matchCategoria =
        this.categoria === 'todas' || r.categoria === this.categoria;

      return matchTexto && matchCategoria;
    });

    this.pagina = 1;
  }

  get recetasVisibles() {
    const inicio = (this.pagina - 1) * this.porPagina;
    return this.filtradas.slice(inicio, inicio + this.porPagina);
  }

  // ⭐ FAVORITOS
  toggleFavorito(id: string): void {
    if (!this.isBrowser) return; // ⚠ Evitar usar localStorage en SSR

    let favs = this.getFavoritos();

    if (favs.includes(id)) {
      favs = favs.filter(f => f !== id);
    } else {
      favs.push(id);
    }

    localStorage.setItem('favs', JSON.stringify(favs));
  }

  esFavorito(id: string): boolean {
    if (!this.isBrowser) return false; // ⚠ Evitar error en SSR
    return this.getFavoritos().includes(id);
  }

  getFavoritos(): string[] {
    if (!this.isBrowser) return []; // ⚠ Evitar error en SSR
    return JSON.parse(localStorage.getItem('favs') || '[]');
  }

  // 📄 PAGINACIÓN
  anterior(): void {
    if (this.pagina > 1) this.pagina--;
  }

  siguiente(): void {
    if (this.pagina * this.porPagina < this.filtradas.length) {
      this.pagina++;
    }
  }
}
