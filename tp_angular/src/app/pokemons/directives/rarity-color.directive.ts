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
        color = '#d4edda';   
        break;
      case '**':
        color = '#bee5eb';    
        break;
      case '***':
        color = '#ffeeba';    
        break;
      case '****':
        color = '#f5c6cb';   
        break;
      default:
        color = '#f8f9fa';    
        break;
    }

    this.el.nativeElement.style.backgroundColor = color;
    this.el.nativeElement.style.borderRadius = "10px";
  }
}
