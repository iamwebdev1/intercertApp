import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrcSubserviceComponent } from './grc-subservice.component';

describe('GrcSubserviceComponent', () => {
  let component: GrcSubserviceComponent;
  let fixture: ComponentFixture<GrcSubserviceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrcSubserviceComponent]
    });
    fixture = TestBed.createComponent(GrcSubserviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
