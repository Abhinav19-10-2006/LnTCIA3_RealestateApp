import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightNew]',
  standalone: true
})
export class HighlightNewDirective implements OnInit {
  @Input('appHighlightNew') listingDate: string | undefined;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  ngOnInit() {
    if (this.listingDate) {
      const today = new Date();
      const listing = new Date(this.listingDate);
      const diffTime = Math.abs(today.getTime() - listing.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 7) {
        this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid #ffd700');
        this.renderer.setAttribute(this.el.nativeElement, 'title', 'New Listing!');
      }
    }
  }
}
