import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrcSolutionsComponent } from './grc-solutions.component';

describe('GrcSolutionsComponent', () => {
  let component: GrcSolutionsComponent;
  let fixture: ComponentFixture<GrcSolutionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrcSolutionsComponent]
    });
    fixture = TestBed.createComponent(GrcSolutionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
