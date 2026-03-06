import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appFeaturedProperty]',
  standalone: true
})
export class FeaturedPropertyDirective implements OnInit {
  @Input('appFeaturedProperty') isFeatured: boolean | undefined;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  ngOnInit() {
    if (this.isFeatured) {
      this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');
      this.renderer.setStyle(this.el.nativeElement, 'border', '3px solid #ffd700');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 0 20px rgba(255, 215, 0, 0.4)');
      this.renderer.setStyle(this.el.nativeElement, 'border-radius', '12px');

      const badge = this.renderer.createElement('span');
      this.renderer.setProperty(badge, 'innerText', 'FEATURED');
      this.renderer.setStyle(badge, 'position', 'absolute');
      this.renderer.setStyle(badge, 'top', '10px');
      this.renderer.setStyle(badge, 'right', '10px');
      this.renderer.setStyle(badge, 'background', '#f44336');
      this.renderer.setStyle(badge, 'color', 'white');
      this.renderer.setStyle(badge, 'padding', '2px 8px');
      this.renderer.setStyle(badge, 'border-radius', '4px');
      this.renderer.setStyle(badge, 'font-size', '10px');
      this.renderer.setStyle(badge, 'font-weight', 'bold');
      this.renderer.setStyle(badge, 'z-index', '1');

      this.renderer.appendChild(this.el.nativeElement, badge);
    }
  }
}
