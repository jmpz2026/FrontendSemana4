import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-signal',
  standalone: true,
  template: `
    <p>Contador: {{ contador() }}</p>
    <button (click)="incrementar()">+1</button>
    <button (click)="reiniciar()">Reiniciar</button>
  `,
})

export class SignalComponent {
  // 1) Crear: una signal con valor inicial 0
  contador = signal(0);

  incrementar() {
    // 2) Actualizar EN FUNCIÓN del valor anterior
    this.contador.update(valor => valor + 1);
  }

  reiniciar() {
    // 3) Reemplazar con un valor nuevo, sin mirar el anterior
    this.contador.set(0);
  }
}
