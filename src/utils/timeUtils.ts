export const SCHOOL_MONTHS = [
    { month: 9, semester: 1, name: '九月' },
    { month: 10, semester: 1, name: '十月' },
    { month: 11, semester: 1, name: '十一月' },
    { month: 12, semester: 1, name: '十二月' },
    { month: 1, semester: 1, name: '一月' },
    // Winter break skipped
    { month: 3, semester: 2, name: '三月' },
    { month: 4, semester: 2, name: '四月' },
    { month: 5, semester: 2, name: '五月' },
    { month: 6, semester: 2, name: '六月' },
    // Summer break skipped
];

export const MONTHS_PER_YEAR = SCHOOL_MONTHS.length; // 9

export function getGameTime(turn: number) {
    // turn is 1-based index
    const yearIndex = Math.floor((turn - 1) / MONTHS_PER_YEAR);
    const monthIndex = (turn - 1) % MONTHS_PER_YEAR;
    
    const grade = yearIndex + 1; // Assuming starts at Grade 1
    const monthData = SCHOOL_MONTHS[monthIndex];
    
    return {
        grade,
        semester: monthData.semester,
        month: monthData.month,
        monthName: monthData.name,
        semesterName: monthData.semester === 1 ? '上学期' : '下学期',
        isHolidayNext: monthIndex === 4 || monthIndex === 8 // After Jan or Jun
    };
}