import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppService } from '../../services/app.service';
import { ApolloError } from '@apollo/client/errors';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
})
export class ProductFormComponent {
  imagePreview: string | ArrayBuffer | null = null;
  selectedFile!: File;
  productForm: FormGroup;
  numericNumberReg = '^[0-9]*$';
  public base64String: any;
  public reader = new FileReader();

  private productsSvc = inject(AppService);
  private fb = inject(FormBuilder);

  i = Array;
  count: number = 100;

  constructor() {
    this.productForm = this.fb.group({
      marca: ['', Validators.required],
      genero: ['', Validators.required],
      item: ['', [Validators.pattern(this.numericNumberReg)]],
      colorArmazon: ['', Validators.required],
      formaArmazon: ['', Validators.required],
      estiloArmazon: ['', Validators.required],
      materialArmazon: ['', Validators.required],
      descripcion: ['', Validators.required],
      precioFactura: ['', [Validators.required, Validators.min(0)]],
      precio_vp: ['', [Validators.required, Validators.min(0)]],
      inventario: ['', [Validators.required, Validators.min(0)]],
      imagen_producto: [''],
    });
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.productForm.patchValue({ image: input.files[0] });
      this.selectedFile = input.files[0];
      console.log(this.selectedFile);
    } else {
      console.warn('No file selected.');
      this.productForm.patchValue({ image: null });
    }

    // Mostrar vista previa de la imagen

    this.reader.onload = () => {
      this.imagePreview = this.reader.result;
    };
    this.reader.readAsDataURL(this.selectedFile);

    let reader = new FileReader();

    reader.readAsArrayBuffer(this.selectedFile);
    console.log('validadnso selectfile :' + this.selectedFile);
    reader.onloadend = () => {
      this.base64String = btoa(String.fromCharCode(...new Uint8Array(reader.result as ArrayBuffer)));
    };

    console.log(this.base64String);
  }

  onSubmit() {
    console.log('entrado');

    if (this.productForm.invalid) return;

    const formData = new FormData();
    formData.append('item', this.productForm.get('item')?.value);
    formData.append('marca', this.productForm.get('marca')?.value);
    formData.append('genero', this.productForm.get('genero')?.value);
    formData.append('colorArmazon', this.productForm.get('colorArmazon')?.value);
    formData.append('formaArmazon', this.productForm.get('formaArmazon')?.value);
    formData.append('estiloArmazon', this.productForm.get('estiloArmazon')?.value);
    formData.append('materialArmazon', this.productForm.get('materialArmazon')?.value);
    formData.append('descripcion', this.productForm.get('descripcion')?.value);
    formData.append('precioFactura', this.productForm.get('precioFactura')?.value);
    formData.append('precio_vp', this.productForm.get('precio_vp')?.value);
    formData.append('inventario', this.productForm.get('inventario')?.value);
    formData.append('imagen_producto', this.base64String);

    /*  this.productService.createProduct(formData).subscribe({
      next: (product) => {
        console.log('Product created:', product);
        this.productService.getProducts();
        this.productForm.reset();
      },
      error: (err) => {
        console.error('Error creating product:', err);
      },
    });
 */

    console.log(this.productForm.get('marca')?.value);

    this.productsSvc.addProduct(formData).subscribe((product) => {
      (product) => {
        console.log('Product created:', product);
        //this.productService.getProducts();
        this.productForm.reset();
      };
    });

    //this.productsSvc.onAddMemeber();
  }
}
