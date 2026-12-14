import {useEffect, useState} from 'react';

export function seasonFor(date: Date) {
    const month = date.getMonth();
    if (month < 2 || month === 11) return 'winter';
    if (month < 5) return 'spring';
    if (month < 8) return 'summer';
    return 'autumn';
}

export function useSeason() {
    const [season, setSeason] = useState(() => seasonFor(new Date()));

    useEffect(() => {
        let timer: number;
        const refresh = () => {
            window.clearTimeout(timer);
            const now = new Date();
            setSeason(seasonFor(now));
            const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
            timer = window.setTimeout(refresh, midnight.getTime() - now.getTime());
        };
        refresh();
        document.addEventListener('visibilitychange', refresh);
        return () => {
            window.clearTimeout(timer);
            document.removeEventListener('visibilitychange', refresh);
        };
    }, []);

    return season;
}
