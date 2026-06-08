import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl, SafeUrl } from '@angular/platform-browser';
import { Apollo, gql } from 'apollo-angular';
import { map } from 'rxjs';

// 2. Define la estructura de la respuesta
interface GetProductsResponse {
  products: Product[];
}
interface Product {
  imagen_producto: String;
}

const QUERY = gql`
  query Prodewewucts {
    products {
      marca
      producto_id
      descripcion_producto
      estatus
      materialArmazon
      imagen_producto
    }
  }
`;

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.scss',
})
export class DemoComponent implements OnInit {
  constructor(
    private cdr: ChangeDetectorRef,
    private sanitizer: DomSanitizer,
  ) {}
  apollo = inject(Apollo);
  products: any;
  numeros = 10;
  imageToShow: SafeUrl | undefined;
  formattedString;
  imageUrl: SafeResourceUrl | null = null;
  loading = true;
  decodedString: any;
  // 3. Crear método para confiar en la URL
  i = 0;
  getSafeBase64(count: number): SafeUrl {
    /* this.imageToShow =this.sanitizer.bypassSecurityTrustResourceUrl(base64String);
console.log("imageToShow: ",'data:image/jpeg;base64,/' +this.imageToShow);
    return this.imageToShow */

    /* codifigicacion de la imagen inicio-------------------------------------------------------------- */
    // Asumiendo que result.imageString es "iVBORw0KGgoAAAANSUhEUgAA..."

    this.imageToShow = atob(this.products[count].imagen_producto);
    console.log(count);

    /* codifigicacion de la imagen fin-------------------------------------------------------------- */
    return this.imageToShow;
  }
  ngOnInit(): void {
    this.apollo.watchQuery<any>({ query: QUERY, errorPolicy: 'all' }).valueChanges.subscribe((data) => {
      this.products = data.data.products;
      console.log(this.products);
      console.log('respuesta de GraphQL: ', data.data.products);
      const unsafeUrl = data.data.products;

      /* codifigicacion de la imagen inicio-------------------------------------------------------------- */
      // Asumiendo que result.imageString es "iVBORw0KGgoAAAANSUhEUgAA..."
      this.formattedString = data.data.products[0].imagen_producto;
      this.decodedString = atob(this.formattedString);
      console.log(this.decodedString);

      /* codifigicacion de la imagen fin--------------------------------------------------------------
  /*    this.imageUrl  = this.sanitizer.bypassSecurityTrustResourceUrl(this.formattedString);
      console.log( `${ data.data.products}` ) */
      this.loading = false;
      // Convertir el Blob en una URL local
      //   const objectURL = URL.createObjectURL(result.data.products[0].imagen_producto);

      this.cdr.detectChanges();
    });
  }
}
