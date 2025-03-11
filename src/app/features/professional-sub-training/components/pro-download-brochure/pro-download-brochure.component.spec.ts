import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProDownloadBrochureComponent } from './pro-download-brochure.component';

describe('ProDownloadBrochureComponent', () => {
  let component: ProDownloadBrochureComponent;
  let fixture: ComponentFixture<ProDownloadBrochureComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProDownloadBrochureComponent]
    });
    fixture = TestBed.createComponent(ProDownloadBrochureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
