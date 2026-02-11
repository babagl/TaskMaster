import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusLabel'
})
export class StatusLabelPipe implements PipeTransform {
  transform(status: 'en-cours' | 'termine'): string {
    return status === 'en-cours' ? 'En cours' : 'Terminée';
  }
}

@Pipe({
  name: 'statusIcon'
})
export class StatusIconPipe implements PipeTransform {
  transform(status: 'en-cours' | 'termine'): string {
    return status === 'en-cours' ? 'fa-clock' : 'fa-check-circle';
  }
}
