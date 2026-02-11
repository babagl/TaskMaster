import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { TaskFormComponent } from './components/tasks/task-form/task-form.component';
import { TaskCardComponent } from './components/tasks/task-card/task-card.component';
import { TaskListComponent } from './components/tasks/task-list/task-list.component';
import { StatsCardsComponent } from './components/tasks/stats-cards/stats-cards.component';
import { StatusLabelPipe, StatusIconPipe } from './pipes/status.pipe';
import { DateFormatPipe, DateStatusPipe } from './pipes/date-format.pipe';

@NgModule({
  declarations: [
    AppComponent,
    TaskFormComponent,
    TaskCardComponent,
    TaskListComponent,
    StatsCardsComponent,
    StatusLabelPipe,
    StatusIconPipe,
    DateFormatPipe,
    DateStatusPipe
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
