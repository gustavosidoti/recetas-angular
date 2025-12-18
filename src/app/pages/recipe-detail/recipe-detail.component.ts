import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RecetasService } from '../../services/recetas.service';
import { Receta } from '../../models/receta.model';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe'; // tu pipe para el iframe seguro
import { CommonModule } from '@angular/common'; // ← necesario para *ngIf y *ngFor

@Component({
  selector: 'app-recipe-detail',
  standalone: true, // ← importante
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.css'],
  imports: [CommonModule, SafeUrlPipe] // ← aquí importas todo lo que uses en la template
})
export class RecipeDetailComponent implements OnInit {
  receta: Receta | null = null;

  constructor(
    private route: ActivatedRoute,
    private recetasService: RecetasService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.recetasService.getRecetas().subscribe((recetas: Receta[]) => {
      this.receta = recetas.find((r: Receta) => r.id === id) || null;
    });
  }
}
