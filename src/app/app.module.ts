import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page-component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { CountryDetailPageComponent } from "./pages/country-detail-page/country-detail-page-component";
import {HeaderComponent} from "./components/header-component/header-component";
import {MedalChartComponent} from "./components/medal-chart/medal-chart.component";
import {CountryChartComponent} from "./components/country-chart/country-chart.component";

@NgModule({
  declarations: [AppComponent, NotFoundComponent],
  imports: [BrowserModule, AppRoutingModule, HeaderComponent, MedalChartComponent, CountryChartComponent, DashboardPageComponent, CountryDetailPageComponent],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
