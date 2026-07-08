import { Component } from '@angular/core';
import { CategoriasService } from 'src/app/Services/categorias.service';

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.css']
})
export class BodyComponent {

  categoria : any;
  arryCategorias: any = [];

  constructor(private _categorias:CategoriasService) {}
  
  ngOnInit(): void {
    this.getCategorias();

  }

getCategorias() {
  this._categorias.getCategorias()
    .subscribe((respuesta: any) => {

      console.log(respuesta);

      this.arryCategorias = respuesta.cr.listCategoria;

      console.log(this.arryCategorias);

    });
}

getCategoriaById(id: number) {
  this._categorias.getCategoriaById(id)
    .subscribe((respuesta: any) => {


      this.categoria = respuesta.cr;

      console.log(this.categoria);

    });
  }
}
