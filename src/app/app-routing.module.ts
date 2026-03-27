import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PainelPrincipalComponent } from './componentes/painel-principal/painel-principal.component';
import { CadastroProdutoComponent } from './componentes/cadastroproduto/cadastroproduto.component';


    const routes: Routes = [
   { path: '', component: PainelPrincipalComponent },
   { path: 'cadastro-produto', component: CadastroProdutoComponent },
   { path: 'cadastro-produto/:id', component: CadastroProdutoComponent },
   { path: 'painel-principal', component: PainelPrincipalComponent }
];
@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }