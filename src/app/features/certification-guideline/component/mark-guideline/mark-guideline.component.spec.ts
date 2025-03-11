import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarkGuidelineComponent } from './mark-guideline.component';

describe('MarkGuidelineComponent', () => {
  let component: MarkGuidelineComponent;
  let fixture: ComponentFixture<MarkGuidelineComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MarkGuidelineComponent]
    });
    fixture = TestBed.createComponent(MarkGuidelineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
