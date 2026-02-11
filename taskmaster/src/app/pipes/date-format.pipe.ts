import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatDate'
})
export class DateFormatPipe implements PipeTransform {
  transform(dateString: string): string {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dateOnly = new Date(date);
    dateOnly.setHours(0, 0, 0, 0);
    
    const diffTime = dateOnly.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const options: Intl.DateTimeFormatOptions = { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    };
    
    const formatted = date.toLocaleDateString('fr-FR', options);
    
    if (diffDays === 0) {
      return `${formatted} (Aujourd'hui)`;
    } else if (diffDays === 1) {
      return `${formatted} (Demain)`;
    } else if (diffDays === -1) {
      return `${formatted} (Hier)`;
    } else if (diffDays < 0) {
      return `${formatted} (En retard)`;
    }
    
    return formatted;
  }
}

@Pipe({
  name: 'dateStatus'
})
export class DateStatusPipe implements PipeTransform {
  transform(dateString: string, taskStatus: string): 'overdue' | 'today' | 'future' | 'completed' {
    if (taskStatus === 'termine') return 'completed';
    
    const date = new Date(dateString);
    date.setHours(0, 0, 0, 0);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (date.getTime() < today.getTime()) {
      return 'overdue';
    } else if (date.getTime() === today.getTime()) {
      return 'today';
    }
    
    return 'future';
  }
}
