import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailForIssueComponent } from './detail-for-issue.component';

describe('DetailForIssueComponent', () => {
  let component: DetailForIssueComponent;
  let fixture: ComponentFixture<DetailForIssueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailForIssueComponent]
    });
    fixture = TestBed.createComponent(DetailForIssueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
