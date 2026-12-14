import {expect, test} from 'vitest';
import {seasonFor} from './use-season';

test('выбирает фон по местному месяцу с января по декабрь', () => {
    const months = Array.from({length: 12}, (_, month) => seasonFor(new Date(2027, month, 1)));
    expect(months).toEqual([
        'winter', 'winter', 'spring', 'spring', 'spring', 'summer',
        'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter',
    ]);
});
