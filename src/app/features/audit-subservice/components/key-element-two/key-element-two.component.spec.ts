import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyElementTwoComponent } from './key-element-two.component';

describe('KeyElementTwoComponent', () => {
  let component: KeyElementTwoComponent;
  let fixture: ComponentFixture<KeyElementTwoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KeyElementTwoComponent]
    });
    fixture = TestBed.createComponent(KeyElementTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
