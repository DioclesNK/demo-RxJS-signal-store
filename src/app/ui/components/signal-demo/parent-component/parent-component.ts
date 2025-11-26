import {Component, model, signal} from '@angular/core';
import {ChildComponent} from '../child-component/child-component';

@Component({
  selector: 'app-parent-component',
  imports: [
    ChildComponent
  ],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.scss'
})
export class ParentComponent {

  parentNumber = signal(0);
  modelNumber = signal(1);

  numFromChild = 0;

  incrementNumber() {
    this.parentNumber.update((currentVal) => currentVal + 12);
  }

  displayChildValue(num: number) {
    this.numFromChild = num;
  }

  sendToChild(): void {
    this.modelNumber.update((currentVal) => currentVal + 2);
  }

  protected readonly model = model;
}
