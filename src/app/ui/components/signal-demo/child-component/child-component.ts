import {Component, input, model, output} from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.html',
  styleUrl: './child-component.scss'
})
export class ChildComponent {
  number = input.required<number>();
  numChange = output<number>();
  modelValue = model.required<number>();

  value: number = 8;

  sendValue() {
    this.numChange.emit(++this.value);
  }

  sendModelValue() {
    this.modelValue.update(current => current + 1);
  }
}
