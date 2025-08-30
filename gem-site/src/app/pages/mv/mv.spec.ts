import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mv } from './mv';

describe('Mv', () => {
    let component: Mv;
    let fixture: ComponentFixture<Mv>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Mv],
        }).compileComponents();

        fixture = TestBed.createComponent(Mv);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
