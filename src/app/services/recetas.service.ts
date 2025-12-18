import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Receta } from '../models/receta.model';


@Injectable({
  providedIn: 'root'
})
export class RecetasService {

  // Aquí podemos usar tu JSON
  private recetas: Receta[] = [
    {
      id: "masa_tarta",
      titulo: "Masa para tarta y empanadas",
      categoria: "masas",
      descripcion: "Clásica para cualquier relleno",
      ingredientes: [
        "100 g de premezcla (si usas casera agregale 1cda de goma xantica)",
        "50g de manteca",
        "25cc de agua caliente + 1 cucharada de sal",
        "1 huevo",
      ],
      preparacion: [
        "Amasar por 10 minutos",
        "Como sugerencia se puede freezar hasta 12 meses",
        "video: https://youtube.com/shorts/I85vWSLSNmk?si=_gNcfXXdQfIVk8Xy"

      ],
      video: "https://youtube.com/shorts/I85vWSLSNmk?si=_gNcfXXdQfIVk8Xy"
    },
    {
      id: "tacos",
      titulo: "Tacos mexicanos",
      categoria: "mexicana",
      descripcion: "Tacos tradicionales",
      ingredientes: [
        "Tortillas",
        "Carne",
        "Cebolla",
        "Cilantro"
      ],
      preparacion: [
        "Cocinar la carne",
        "Calentar tortillas",
        "Montar los tacos"
      ],
      video: "https://www.youtube.com/embed/8Q_9h6VKm9c"
    }
  ];

  private url = 'assets/recetas.json';

  constructor() {}

  getRecetas(): Observable<Receta[]> {
    return of(this.recetas); // Retorna un observable con las recetas
}
}
