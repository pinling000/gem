import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FanClub } from './fanClub';

describe('FanClub', () => {
    let component: FanClub;
    let fixture: ComponentFixture<FanClub>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FanClub],
        }).compileComponents();

        fixture = TestBed.createComponent(FanClub);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
