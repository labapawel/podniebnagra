import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { StartGryComponent } from './start-gry.component';

describe('StartGryComponent', () => {
  let component: StartGryComponent;
  let fixture: ComponentFixture<StartGryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StartGryComponent ],
      imports: [FormsModule],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StartGryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
