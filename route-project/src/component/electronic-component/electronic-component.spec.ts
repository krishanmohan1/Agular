import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectronicComponent } from './electronic-component';

describe('ElectronicComponent', () => {
  let component: ElectronicComponent;
  let fixture: ComponentFixture<ElectronicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElectronicComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ElectronicComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
