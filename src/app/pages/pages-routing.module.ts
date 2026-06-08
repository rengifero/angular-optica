import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddProductComponent } from '@app/components/add-product/add-product.component';
import { ProductEditComponent } from '@app/components/product-edit/product-edit.component';
import { ProductFormComponent } from '@app/components/product-form/product-form.component';
import { ProductListComponent } from '@app/components/product-list/product-list.component';
import { Shell } from '@app/shell/services/shell.service';
import { DashboardComponent } from '@pages/dashboard/dashboard.component';
import { ProductComponent } from './product/product.component';
import { DemoComponent } from '@app/demo/demo/demo.component';
import { CartComponent } from './cart/cart.component';

const routes: Routes = [
  Shell.childRoutes([
    {
      path: 'dashboard',
      component: DashboardComponent,
    },
    {
      path: 'users',
      loadChildren: () => import('./users/users.module').then((m) => m.UsersModule),
    },
    {
      path: 'alta',
      component: AddProductComponent,
    },
    {
      path: 'list',
      component: ProductListComponent,
    },
    {
      path: 'edit',
      component: ProductEditComponent,
    },

    {
      path: 'products',
      component: ProductComponent,
    },
    {
      path: 'demo',
      component: DemoComponent,
    },
    {
      path: 'cart',
      component: CartComponent,
    },

    // Fallback when no prior route is matched
    { path: '**', redirectTo: '', pathMatch: 'full' },
  ]),
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
