import { afterNextRender, Component, effect, inject, Injector, OnInit, runInInjectionContext, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Product } from '@app/models/product';
import { AppService } from '@app/services/app.service';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],

  templateUrl: './product-edit.component.html',
  styleUrl: './product-edit.component.scss',
})
export class ProductEditComponent implements OnInit {
  product: Product = {
    marca: 'patito',
    producto_id: '',
    descripcion_producto: '',
    precio_factura: 0,
    precio_vp: 0,
    imagen_producto: '',
    estatus: '',
    colorArmazon: '',
    formaArmazon: '',
    estiloArmazon: '',
    materialArmazon: '',
    genero: '',
    inventario: 0,
  };
  private injector = inject(Injector);
  counter = signal(0);
  //  product :Product
  count: number = 100;
  newForm: FormGroup;

  disabled: boolean = true;
  i = Array;
  private sharedService = inject(AppService);
  data = this.sharedService.sharedData();

  constructor(private fb: FormBuilder) {
    console.log('entrando a editComponent');
    console.log(this.data);
    console.log(this.counter());
    this.counter.set(10);
    console.log(this.counter());

    this.ejecutafuntion();

    effect(() => {
      console.log(`El contador cambió a: ${this.counter()}`);

      this.product = { ...this.data };
    });

    this.newForm = new FormGroup({
      marca: new FormControl(''),
      descripcion_producto: new FormControl(''),
      colorArmazon: new FormControl(''),
      formaArmazon: new FormControl(''),
      estiloArmazon: new FormControl(''),
      materialArmazon: new FormControl(''),
      precio_factura: new FormControl(''),
      inventario: new FormControl(''),
      PVP: new FormControl(''),
    });
    this.product = { ...this.data };
    this.newForm.setValue({
      marca: this.product.marca,
      descripcion_producto: this.product.descripcion_producto,
      colorArmazon: this.product.colorArmazon,
      formaArmazon: this.product.formaArmazon,
      estiloArmazon: this.product.estiloArmazon,
      materialArmazon: this.product.materialArmazon,
      precio_factura: 10,
      inventario: 10,
      PVP: 10,
    }); //breaks

    /* this.newForm.set setValue({
   marca: this.product.marca,
   descripcion_producto: this.product.descripcion_producto,
   colorArmazon: this.product.colorArmazon,
   formaArmazon: this.product.colorArmazon,
   estiloArmazon: this.product.formaArmazon,
   materialArmazon: this.product.formaArmazon,
   precio_factura: this.product.precio_factura,
   inventario: this.product.inventario,
 
}); */

    /* this.newForm = this.fb.group({
      marca: [this.product.marca, Validators.required],
     descripcion_producto: [this.product.descripcion_producto, Validators.required],
       colorArmazon: ['', Validators.required],
      formaArmazon: ['', Validators.required],
      estiloArmazon: ['', Validators.required],
      materialArmazon: ['', Validators.required],
      precio_factura: ['', Validators.required],
      inventario: ['', Validators.required], 
    });*/

    console.log(this.product.marca);

    /*  this.newForm.setValue({colorArmazon:this.product.colorArmazon});
  this.newForm.setValue({formaArmazon:this.product.formaArmazon});
  this.newForm.setValue({estiloArmazon:this.product.estiloArmazon});
    this.newForm.setValue({materialArmazon:this.product.materialArmazon});
    this.newForm.setValue({precio_factura:this.product.precio_factura});
     this.newForm.setValue({inventario:this.product.inventario});
 */
  }

  ejecutafuntion() {
    console.log('ejecutando funcion');
    this.counter.update((value) => value + 1);
    console.log(this.counter());
  }
  ngOnInit() {
    console.log('cargando componente edit');
    /*  this.product = this.data 
    console.log(this.product); */
  }
  saveProduct(): void {
    console.log(this.product);
    const formData = new FormData();
    formData.append('marca', this.newForm.get('marca')?.value);
    formData.append('descripcion_producto', this.newForm.get('descripcion_producto')?.value);
    formData.append('colorArmazon', this.newForm.get('colorArmazon')?.value);
    formData.append('formaArmazon', this.newForm.get('formaArmazon')?.value);
    formData.append('estiloArmazon', this.newForm.get('estiloArmazon')?.value);
    formData.append('materialArmazon', this.newForm.get('materialArmazon')?.value);
    formData.append('precio_factura', this.newForm.get('precio_factura')?.value);
    formData.append('inventario', this.newForm.get('inventario')?.value);
    formData.append('PVP', this.newForm.get('PVP')?.value);
    formData.append('producto_id', this.product.producto_id);

    this.sharedService.editProduct(formData).subscribe({
      next: () => {
        alert('add product whit success!');
        this.product = {
          marca: '',
          producto_id: '',
          descripcion_producto: '',
          precio_factura: 0,
          precio_vp: 0,
          imagen_producto: '',
          estatus: '',
          colorArmazon: '',
          formaArmazon: '',
          estiloArmazon: '',
          materialArmazon: '',
          genero: '',
          inventario: 0,
        }; // Reset form
      },
      error: (err) => {
        console.error(err);
        alert('add product whit success!');
        this.clearFields();

        this.product = {
          marca: '',
          producto_id: '',
          descripcion_producto: '',
          precio_factura: 0,
          precio_vp: 0,
          imagen_producto: '',
          estatus: '',
          colorArmazon: '',
          formaArmazon: '',
          estiloArmazon: '',
          materialArmazon: '',
          genero: '',
          inventario: 0,
        }; // Reset form
      },
    });
  }

  clearFields() {
    this.newForm.reset(); // Resets all controls in the form group
    // Or, to reset a specific control:
    // this.myForm.get('name').reset();
  }
  salva(): void {
    console.log(this.product);
  }
}
