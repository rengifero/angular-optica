import { Component, Inject, inject, OnInit, signal, ViewChild } from '@angular/core';
import { Product } from '../../models/product';

import { FormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe, NgFor } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';

import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { AppService } from '@app/services/app.service';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatPaginatorModule, HeaderComponent, CurrencyPipe],

  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent implements OnInit {
  displayedColumns: string[] = ['producto_id', 'marca', 'description', 'colorArmazon', 'price', 'actions'];
  dataSource = new MatTableDataSource<Product>();

  @ViewChild(MatSort) sort!: MatSort;

  private productsSvc = inject(AppService);
  products: any = [];

  constructor(
    private productService: AppService,
    private router: Router,
    private location: Location,
  ) {}

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {
    this.loadProducts();
  }
  loadProducts(): void {
    this.productsSvc.getProducts().subscribe({
      next: (data) => {
        console.log('cargando datos');

        this.products = data;
        console.log(this.products.products);
        this.dataSource.data = this.products.products; // Imposta i dati nella dataSource
        this.dataSource.sort = this.sort; // Attiva il sorting
      },
      error: (err) => console.error(err),
    });

    /* this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.dataSource.data = data; // Imposta i dati nella dataSource
        this.dataSource.sort = this.sort; // Attiva il sorting
      },
      error: (err) => console.error(err)
    });
 */
  }

  /*   deleteProduct(id: string): void {
    this.productsSvc.deleteProduct(id).subscribe(() => {
      this.loadProducts(); // Aggiorna la lista dei prodotti
    });
  } */

  deleteProduct(id: string): void {
    alert('esta seguro de borrar el producto?: ' + id);
    this.productsSvc.deleteProduct(id);
  }

  editProduct(product: Product) {
    console.log(product);

    this.updateData(product);
  }
  updateData(product: Product) {
    this.productsSvc.setData(product);

    this.changeData(product);
    console.log('antes de editar');
    this.router.navigate(['/edit']);
  }
  changeData(product: Product): void {
    console.log('otra vez');
    console.log(product);
    this.productsSvc.updateData(product);
  }
}
