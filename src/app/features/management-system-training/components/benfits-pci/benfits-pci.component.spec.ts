import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BenfitsPciComponent } from './benfits-pci.component';

describe('BenfitsPciComponent', () => {
  let component: BenfitsPciComponent;
  let fixture: ComponentFixture<BenfitsPciComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BenfitsPciComponent]
    });
    fixture = TestBed.createComponent(BenfitsPciComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
