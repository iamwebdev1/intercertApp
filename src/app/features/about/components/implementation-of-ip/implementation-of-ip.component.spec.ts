import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImplementationOfIpComponent } from './implementation-of-ip.component';

describe('ImplementationOfIpComponent', () => {
  let component: ImplementationOfIpComponent;
  let fixture: ComponentFixture<ImplementationOfIpComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ImplementationOfIpComponent]
    });
    fixture = TestBed.createComponent(ImplementationOfIpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
