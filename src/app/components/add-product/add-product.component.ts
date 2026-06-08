import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';

import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AppService } from '@app/services/app.service';
import { switchMap } from 'rxjs';
@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.scss',
})
export class AddProductComponent implements OnInit {
  product: Product = {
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
  };
  srcResult;
  count: number = 100;
  newForm: FormGroup;
  foodCtrl: FormControl;
  disabled: boolean = true;
  imagePreview: string | ArrayBuffer | null = null;
  selectedFile!: File;
  numericNumberReg = '^[0-9]*$';
  public base64String: any;
  public reader = new FileReader();
  i = Array;

  constructor(
    private productService: AppService,
    private fb: FormBuilder,
  ) {}
  ngOnInit() {
    this.foodCtrl = new FormControl({ value: '', disabled: this.disabled });

    this.newForm = this.fb.group({
      marca: ['', Validators.required],
      descripcion_producto: ['', Validators.required],
      colorArmazon: ['', Validators.required],
      formaArmazon: ['', Validators.required],
      estiloArmazon: ['', Validators.required],
      materialArmazon: ['', Validators.required],
      precioFactura: ['', Validators.required],
      PVP: ['', Validators.required],
      inventario: ['', Validators.required],
      imagen_producto: [''],
    });
  }
  onFileSelected() {
    const inputNode: any = document.querySelector('#file');
    this.selectedFile = inputNode.files[0];
    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.srcResult = e.target.result;
      };

      reader.readAsArrayBuffer(inputNode.files[0]);
    }

    let reader = new FileReader();

    reader.readAsArrayBuffer(this.selectedFile);
    console.log('validadnso selectfile :' + this.selectedFile);
    reader.onloadend = () => {
      this.base64String = btoa(String.fromCharCode(...new Uint8Array(reader.result as ArrayBuffer)));
      console.log(this.base64String);
    };
  }
  saveProduct(): void {
    const formData = new FormData();
    formData.append('marca', this.newForm.get('marca')?.value);
    formData.append('descripcion_producto', this.newForm.get('descripcion_producto')?.value);
    formData.append('precioFactura', this.newForm.get('precioFactura')?.value);
    formData.append('colorArmazon', this.newForm.get('colorArmazon')?.value);
    formData.append('formaArmazon', this.newForm.get('formaArmazon')?.value);
    formData.append('estiloArmazon', this.newForm.get('estiloArmazon')?.value);
    formData.append('materialArmazon', this.newForm.get('materialArmazon')?.value);
    formData.append('PVP', this.newForm.get('PVP')?.value);
    formData.append('inventario', this.newForm.get('inventario')?.value);
    formData.append('imagen_producto', this.base64String);

    this.productService
      .addProduct(formData)
      .pipe(
        switchMap((producto_id: string) => {
          // Ejecuta la segunda mutación utilizando el ID retornado por la primera
          return this.productService.addPrecio(formData, producto_id);
        }),
      )

      .subscribe({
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
          this.clearFields();
        },
        error: (err) => {
          console.error(err);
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

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.newForm.patchValue({ image: input.files[0] });

      this.selectedFile = input.files[0];

      console.log(this.selectedFile);
    } else {
      console.warn('No file selected.');
      this.newForm.patchValue({ image: null });
    }

    // Mostrar vista previa de la imagen

    this.reader.onload = () => {
      console.log('listo para mostrar imagen preview');
      this.imagePreview = this.reader.result;
    };
    this.reader.readAsDataURL(this.selectedFile);

    let reader = new FileReader();

    reader.readAsArrayBuffer(this.selectedFile);
    console.log('validadnso selectfile :', this.selectedFile);
    reader.onloadend = () => {
      this.base64String = btoa(String.fromCharCode(...new Uint8Array(reader.result as ArrayBuffer)));
      console.log(this.base64String);
    };
  }
}
