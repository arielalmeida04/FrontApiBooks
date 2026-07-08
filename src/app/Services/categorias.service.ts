import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {

 private url = "http://localhost:8080/v1/categorias";
  constructor(private http: HttpClient ) {}

  getCategorias(){
    const headers = new HttpHeaders({
      authorization: 'Basic ' + btoa("admin"+ ':'+ "admin")
    });


    return this.http.get(this.url, { headers: headers });
  }
  getCategoriaById(id: number){
   return this.http.get(`${this.url}/${id}`);
  }
}
