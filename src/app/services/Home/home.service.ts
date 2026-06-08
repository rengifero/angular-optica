import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, Query } from '@angular/core';
import { firstValueFrom, map, Observable } from 'rxjs';
import { Apollo, gql } from 'apollo-angular';

const QUERY = gql`
  query MyQuery {
    products {
      categoria
      colorArmazon
      descripcion_producto
      estatus
      estiloArmazon
      formaArmazon
      genero
      marca
      materialArmazon
      producto_id
    }
  }
`;

const query = `
      query DemoQuery {
  products {
  imagen_producto
    marca
     producto_id
      descripcion_producto
      estatus
    materialArmazon
      categoria
    colorArmazon
   genero
    
  }
}
 
    `;

const QUERY1 = gql`
  query MyQuery($id: Int!) {
    consu175_POS_Producto_by_pk(producto_id: $id) {
      producto_id
      marca
      precio_vp
      imagen_producto
      descripcion_producto
      estiloArmazon
      formaArmazon
      materialArmazon
      precio_factura
    }
  }
`;

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private PATH = 'graphql';
  // private HOST = "https://creative-worm-31.hasura.app/v1/graphql";
  private HOST = 'http://localhost:3000/graphql';
  private fullUrl = this.HOST;

  constructor(private apollo: Apollo) {}
  private readonly http = inject(HttpClient);

  getAllProducts(): Observable<any> {
    //return this.http.get(`https://ecommerce.routemisr.com/api/v1/products`)

    return this.http.post(this.fullUrl, { query });
  }

  fetchData() {
    const body = {
      query: QUERY,
    };

    // GraphQL requiere Content-Type: application/json
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    return this.http.post(this.fullUrl, { query }, { headers });
  }

  getSpecificProducts(id: string | null): Observable<any> {
    return this.http.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  }

  getSpecificProductsId(id: string | null): Observable<any> {
    console.log('editando...');
    return this.apollo
      .watchQuery({
        query: QUERY1,
        variables: {
          id: Number(id),
        },

        fetchPolicy: 'network-only',
        context: {
          uri: this.fullUrl,
        },
      })
      .valueChanges.pipe(
        map((result: any) => {
          console.log(result.data.Producto_by_pk);
          return result.data;
        }),
      );
  }

  getProducts(): Observable<any> {
    console.log('entrando por aqui');
    return this.apollo
      .watchQuery({
        query: QUERY,
        context: {
          uri: this.fullUrl,
        },
      })
      .valueChanges.pipe(
        map((result: any) => {
          console.log(result.data.Producto);
          return result.data.Producto;
        }),
      );
  }
}
