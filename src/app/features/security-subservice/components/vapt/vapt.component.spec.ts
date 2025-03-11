import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VAPTComponent } from './vapt.component';

describe('VAPTComponent', () => {
  let component: VAPTComponent;
  let fixture: ComponentFixture<VAPTComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VAPTComponent]
    });
    fixture = TestBed.createComponent(VAPTComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
