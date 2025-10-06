import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagasinDetailComponent } from './magasin-detail.component';

describe('MagasinDetailComponent', () => {
  let component: MagasinDetailComponent;
  let fixture: ComponentFixture<MagasinDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagasinDetailComponent]
    });
    fixture = TestBed.createComponent(MagasinDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
