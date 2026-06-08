import { Component, inject } from '@angular/core';
import { HomeService } from '../../services/Home/home.service';
import { IProducts } from '../../interfaces/Products/iproducts';

import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { CartService } from '../../services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { SearchPipe } from '@app/pipes/search.pipe';

@Component({
  selector: 'app-product',
  imports: [FormsModule, SearchPipe, NgxPaginationModule, RouterLink],
  standalone: true,
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss',
})
export class ProductComponent {
  p: number = 1;
  test: string = '';
  imagen: any;
  products: IProducts[] = [];
  Products: any;

  constructor(private productService: HomeService) {}
  ngOnInit(): void {
    this.getAllproduct();

    /*     this.productService.getProducts().subscribe((data) => {
          console.log(data)
        this.Products = data
        
        //this.products = data
 }) */
  }

  private readonly homeService = inject(HomeService);
  private readonly cartservices = inject(CartService);
  private readonly ToastrService = inject(ToastrService);

  getAllproduct() {
    this.homeService.getAllProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.Products = res.data.products;
        // console.log( 'data:image/jpeg;base64,'+this.Products[0].imagen_producto)

        /*  this.imagen =res.data.products[0].imagen_producto;
           const binary = res.data.products.imagen_producto;
           const base64String = btoa(String.fromCharCode(...new Uint8Array(binary)));
    console.log(base64String) */
        //image: base64String, mimeType: 'image/png'
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  addCart(id: string): void {
    this.cartservices.addProducttoCart(id).subscribe({
      next: (res) => {
        console.log(res);
        this.ToastrService.success('Go To cart');
        console.log('hellllllo');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
