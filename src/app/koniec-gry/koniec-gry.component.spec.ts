import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { KoniecGryComponent } from './koniec-gry.component';

describe('KoniecGryComponent', () => {
  let component: KoniecGryComponent;
  let fixture: ComponentFixture<KoniecGryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KoniecGryComponent ],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KoniecGryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
