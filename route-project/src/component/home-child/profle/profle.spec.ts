import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profle } from './profle';

describe('Profle', () => {
  let component: Profle;
  let fixture: ComponentFixture<Profle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profle],
    }).compileComponents();

    fixture = TestBed.createComponent(Profle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
