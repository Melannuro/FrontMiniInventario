import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Producto } from '../model/producto';
import { environment } from '../../environments/environments.prod';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private http: HttpClient = inject(HttpClient);

  private getUrl(): string {
    if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      return '/api/v1/productos/producto';
    }
    return environment.apiUrl + '/api/v1/productos/producto';
  }

  private httpHeaders = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  mostrarProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.getUrl());
  }

  mostrarProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.getUrl()}/${id}`);
  }

  crearProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.getUrl(), producto, { headers: this.httpHeaders });
  }

  eliminarProducto(id: number): Observable<Producto> {
    return this.http.delete<Producto>(`${this.getUrl()}/${id}`);
  }

  actualizarProducto(producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.getUrl()}/${producto.idProducto}`, producto, { headers: this.httpHeaders });
  }
}
