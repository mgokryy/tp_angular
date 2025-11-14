import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[rarityColor]',
  standalone: true
})
export class RarityColorDirective implements OnInit {

  @Input('rarityColor') rarity!: string; 

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.setBackgroundColor();
  }

  setBackgroundColor() {
    let color = '';

    switch (this.rarity) {
      case '*':
        color = '#d4edda';   // vert très clair
        break;
      case '**':
        color = '#bee5eb';    // bleu très clair
        break;
      case '***':
        color = '#ffeeba';    // jaune clair
        break;
      case '****':
        color = '#f5c6cb';    // rouge clair
        break;
      default:
        color = '#f8f9fa';    // gris clair
        break;
    }

    this.el.nativeElement.style.backgroundColor = color;
    this.el.nativeElement.style.borderRadius = "10px";
  }
}
