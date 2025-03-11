import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyGetCertifiedComponent } from './why-get-certified.component';

describe('WhyGetCertifiedComponent', () => {
  let component: WhyGetCertifiedComponent;
  let fixture: ComponentFixture<WhyGetCertifiedComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WhyGetCertifiedComponent]
    });
    fixture = TestBed.createComponent(WhyGetCertifiedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
