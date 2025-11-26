import {Component} from '@angular/core';
import {CompoA} from '../../components/subscribe-demo/compo-a/compo-a';
import {CompoB} from '../../components/subscribe-demo/compo-b/compo-b';
import {CompoC} from '../../components/subscribe-demo/compo-c/compo-c';
import {CompoD} from '../../components/subscribe-demo/compo-d/compo-d';

@Component({
  selector: 'app-home-page',
  imports: [
    CompoA,
    CompoB,
    CompoC,
    CompoD
  ],
  templateUrl: './subscribe-page.html',
  styleUrl: './subscribe-page.scss'
})
export class SubscribePage {
}
