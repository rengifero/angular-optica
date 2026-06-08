import { RouterModule, Routes } from '@angular/router';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { NgModule } from '@angular/core';
import { ProductComponent } from './pages/product/product.component';
import { DemoComponent } from './demo/demo/demo.component';

export const routes: Routes = [
  // Fallback when no prior route is matched
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login', pathMatch: 'full' },
  { path: 'alta', redirectTo: '/alta', pathMatch: 'full' },
  { path: 'list', component: ProductListComponent }, // Lista prodotti

  { path: 'products', component: ProductComponent }, // Lista prodotti
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload' })],
  exports: [RouterModule],
  declarations: [],
})
export class AppRoutingModule {}
