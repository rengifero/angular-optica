import { HttpClient } from '@angular/common/http';
import { inject, Injectable, linkedSignal, Signal, signal, WritableSignal } from '@angular/core';

import { BehaviorSubject, filter, map, Observable, of, tap } from 'rxjs';
import { Apollo, gql } from 'apollo-angular';
import invariant from 'ts-invariant';
import { Router } from '@angular/router';
import { Product } from '@app/models/product';
import { FormGroup } from '@angular/forms';

interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: {
    color: string;
    type: string;
  };
  ip: string;
  address: {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    country: string;
  };
  macAddress: string;
  university: string;
  bank: {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
  };
  company: {
    department: string;
    name: string;
    title: string;
    address: {
      address: string;
      city: string;
      state: string;
      stateCode: string;
      postalCode: string;
      coordinates: {
        lat: number;
        lng: number;
      };
      country: string;
    };
  };
  ein: string;
  ssn: string;
  userAgent: string;
  crypto: {
    coin: string;
    wallet: string;
    network: string;
  };
  role: string;
}

const INSERT_PRODUCTO = gql`
  mutation createProduct(
    $marca: String!
    $colorArmazon: String
    $formaArmazon: String
    $estiloArmazon: String
    $materialArmazon: String
    $descripcion_producto: String
    $imagen_producto: String
    $inventario: Int
  ) {
    createProductInput(
      objects: [
        {
          marca: $marca
          colorArmazon: $colorArmazon
          formaArmazon: $formaArmazon
          estiloArmazon: $estiloArmazon
          materialArmazon: $materialArmazon
          descripcion_producto: $descripcion_producto
          imagen_producto: $imagen_producto
        }
      ]
    ) {
      affected_rows
    }
  }
`;

export const CREATE_PRODUCT_MUTATION = gql`
  mutation CreateProduct($createProductInput: CreateProductInput!) {
    createProduct(createProductInput: $createProductInput) {
      producto_id
      marca
      descripcion_producto
      genero
      estatus
      colorArmazon
      estiloArmazon
      formaArmazon
      materialArmazon
    }
  }
`;

export const CREATE_PRECIO_MUTATION = gql`
  mutation createPrecioInput($input: CreatePrecioInput!) {
    createPrecio(createPrecioInput: $input) {
      pvp
      ultimo_precio_factura
      producto_id_Fk
    }
  }
`;

export const CRATE_PRECIO_MUTATION2 = gql`
  mutation createPrecioInput($input: CreatePrecioInput!) {
    createPrecio(createPrecioInput: $input) {
      pvp
      ultimo_precio_factura
      producto_id_Fk
    }
  }
`;

/* Edit */

export const MUTATION_UPDATE = gql`
  mutation ActualizarInformacionProducto($input: UpdateProductInput!) {
    updateProduct(updateProductInput: $input) {
      # Aquí solicitas los campos que deseas que el servidor te devuelva tras el éxito
      producto_id
      marca
      descripcion_producto
      colorArmazon
      estatus
    }
  }
`;

const QUERY = gql`
  query product {
    products {
      producto_id
      marca
      descripcion_producto
      formaArmazon
      estiloArmazon
      colorArmazon
      materialArmazon
    }
  }
`;

/* query para sacar el precio */
const QUERY_PRECIO = gql`
  query GetPrecio($producto_id_Fk: Int!) {
    precio(producto_id_Fk: $producto_id_Fk) {
      producto_id_Fk
      pvp
      ultimo_precio_factura
      fecha_act_precio
    }
  }
`;

/* const QUERY =`
  query product {
            products {
              marca
              descripcion_producto
              formaArmazon
              estiloArmazon
              colorArmazon
              materialArmazon
              imagen_producto
}
}` */

const MUTATION_DELETE = gql`
  mutation MyMutation2($id: Int!) {
    delete_Producto(where: { producto_id: { _eq: $id } }) {
      affected_rows
    }
  }
`;

@Injectable({
  providedIn: 'root',
})
export class AppService {
  httpClient = inject(HttpClient);
  apollo = inject(Apollo);
  public router = inject(Router);
  private PATH = 'graphql';
  // private HOST = "https://creative-worm-31.hasura.app/v1/graphql";
  private HOST = 'http://localhost:3000/graphql';
  private fullUrl = this.HOST;
  // initial state
  public _product: WritableSignal<Product> = signal(null); // Private writable signal
  // Public read-only signal exposed to other components
  public readonly dataSignal = this._product.asReadonly(); // Private writable signal
  get sharedData() {
    return this.dataSignal;
  }

  getDataSignal() {
    // Public read-only signal exposed to other components
    return this.dataSignal();
  }

  setData(value: Product) {
    console.log('setea valor');
    console.log(value);
    this._product.set(value);
    console.log(this._product());
  }

  updateData(producto: Product): void {
    this._product.set(producto);
  }

  getProducts(): Observable<any> {
    console.log('entrando por aqui');
    return this.apollo
      .watchQuery<any>({
        query: QUERY,
        fetchPolicy: 'network-only',
        context: {
          uri: this.fullUrl,
        },
      })
      .valueChanges.pipe(
        map((result: any) => {
          console.log('devolvs iendo datode localservee');
          console.log(result.data);
          return result.data;
        }),
      );
  }

  /* get precios */
  getPrecios(producto_id: number): Observable<any> {
    console.log('entrando por aqui');
    return this.apollo
      .watchQuery<any>({
        query: QUERY_PRECIO,
        variables: {
          producto_id_Fk: producto_id,
        },
        fetchPolicy: 'network-only',
        context: {
          uri: this.fullUrl,
        },
      })
      .valueChanges.pipe(
        map((result: any) => {
          console.log('devolvs precios localservee');
          console.log(result.data);
          return result.data;
        }),
      );
  }

  addProduct(form: FormData): Observable<any> {
    let precioFactura = parseFloat(form.get('precioFactura') as string);
    /*  */

    console.log('colorArmazon: ' + form.get('colorArmazon'));
    console.log('formaArmazon: ' + form.get('formaArmazon'));
    console.log('estiloArmazon: ' + form.get('estiloArmazon'));
    console.log('materialArmazon: ' + form.get('materialArmazon'));
    console.log('descripcion_producto: ' + form.get('descripcion_producto'));
    console.log('precioFactura: ' + form.get('precioFactura'));
    console.log('inventario: ' + form.get('inventario'));
    /*  console.log("inveimagen_productotario:"+form.get("imagen_producto")) */

    return this.apollo
      .mutate({
        // mutation: INSERT_PRODUCTO,
        mutation: CREATE_PRODUCT_MUTATION,
        variables: {
          createProductInput: {
            marca: form.get('marca'),
            colorArmazon: form.get('colorArmazon'),
            formaArmazon: form.get('formaArmazon'),
            estiloArmazon: form.get('estiloArmazon'),
            materialArmazon: form.get('materialArmazon'),
            descripcion_producto: form.get('descripcion_producto'),
            imagen_producto: form.get('imagen_producto'),
            //precioFactura: precioFactura,

            //inventario: "temporalñ",
            categoria: 'rtempo',
            genero: 'rtempo',
            estatus: 'rtempo',
            producto_id: 0,
          },
        },

        context: {
          uri: this.fullUrl,
        },
      })
      .pipe(map((response: any) => response.data.createProduct.producto_id));
  }

  /* add precio */
  addPrecio(form: FormData, producto_id: string): Observable<any> {
    let precioFactura = parseFloat(form.get('precioFactura') as string);
    let pvp = parseFloat(form.get('PVP') as string);

    console.log('precioFactura: ' + precioFactura);
    console.log('PVP: ' + form.get('PVP'));

    return this.apollo.mutate({
      mutation: CREATE_PRECIO_MUTATION,
      variables: {
        input: {
          pvp: pvp,
          ultimo_precio_factura: precioFactura,
          producto_id_Fk: producto_id,
        },
      },

      context: {
        uri: this.fullUrl,
      },
    });
  }

  /* 
EDITAR PRODUCTO 
*/
  editProduct(form: FormData): Observable<any> {
    let precioFactura = parseFloat(form.get('precioFactura') as string);

    /*  */

    console.log('colorArmazon: ' + form.get('colorArmazon'));
    console.log('formaArmazon: ' + form.get('formaArmazon'));
    console.log('estiloArmazon: ' + form.get('estiloArmazon'));
    console.log('materialArmazon: ' + form.get('materialArmazon'));
    console.log('descripcion_producto: ' + form.get('descripcion_producto'));
    console.log('precio_factura: ' + form.get('precio_factura'));
    console.log('inventario: ' + form.get('inventario'));
    console.log('producto_id: ' + form.get('producto_id'));

    /*  console.log("inveimagen_productotario:"+form.get("imagen_producto")) */

    return this.apollo.mutate({
      mutation: MUTATION_UPDATE,
      variables: {
        input: {
          marca: form.get('marca'),
          descripcion_producto: form.get('descripcion_producto'),
          colorArmazon: form.get('colorArmazon'),
          formaArmazon: form.get('formaArmazon'),
          estiloArmazon: form.get('estiloArmazon'),
          materialArmazon: form.get('materialArmazon'),
          //   imagen_producto: form.get('imagen_producto'),
          //inventario: "temporalñ",
          categoria: 'rtempo',
          genero: 'rtempo',
          estatus: 'rtempo',
          producto_id: parseFloat(form.get('producto_id') as string),
        },
      },

      context: {
        uri: this.fullUrl,
      },
    });
  }

  outlineToggle = signal(false);
  outline = linkedSignal({
    source: this.outlineToggle,
    computation: (value) => (value ? 'outline' : 'fill'),
  });

  outlinedToggle = signal(false);
  outlined = linkedSignal({
    source: this.outlinedToggle,
    computation: (value) => (value ? 'outlined' : 'raised'),
  });

  gridToggle = signal(false);
  grid = linkedSignal({
    source: this.gridToggle,
    computation: (value) => (value ? 'grid' : 'list'),
  });

  usersResponse = new BehaviorSubject<UsersResponse | null>(null);
  usersResponse$ = this.usersResponse.asObservable();

  fetchUsers() {
    return this.httpClient.get<UsersResponse>('https://dummyjson.com/users').pipe(tap((response) => this.usersResponse.next(response)));
  }

  marshalledUsersInToSearchResults$ = this.usersResponse$.pipe(
    filter((response) => response !== null),
    map((response) => this.marshallUsersInToResults(response)),
  );

  marshallUsersInToResults({ users }: UsersResponse) {
    return users.map((user) => ({
      title: user.firstName + ' ' + user.lastName,
      description: `${user.email} ${user.phone}`,
      image: user.image,
    }));
  }

  /* borra registro */

  deleteProduct(id: string) {
    console.log('entrandoa borra datos');
    console.log(id);
    return this.apollo
      .mutate({
        mutation: MUTATION_DELETE,

        variables: { id: Number(id) },
        fetchPolicy: 'network-only',

        context: {
          uri: this.fullUrl,
        },
        refetchQueries: [{ query: QUERY }],
        /*   update: (cache) => {
         const existingTodos: any = cache.readQuery({ query: QUERY });
         const newTodos = existingTodos.Producto.filter((t:any) => (t.id !== id));
         cache.writeQuery({
           query: QUERY,
           data: { query: newTodos }
         });
       } */
      })
      .subscribe(
        ({ data }) => {
          console.log('got data', data);
          return;
        },
        (error) => {
          //                   this.router.navigate(['/products']);
          //this.router.navigate(['/products'])

          window.location.reload();
          console.log('there was an error sending the query', error);
          return;
        },
      );
  }
}
