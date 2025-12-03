import * as XLSX from 'xlsx';
import type { Student, ExcelRawRow } from '../types';

export const parseExcelData = (file: File): Promise<Student[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            const data = e.target?.result;
            if (!data) {
                reject(new Error("Failed to read file"));
                return;
            }

            try {
                const workbook = XLSX.read(data, { type: 'binary' });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];

                // Convert to JSON
                const jsonData = XLSX.utils.sheet_to_json<ExcelRawRow>(sheet);

                // Extract subject headers (keys that are not fixed columns)
                // Assuming the first row determines the headers. 
                // However, sheet_to_json uses the first row as keys by default.
                // We need to identify which keys are subjects.
                // Fixed keys: '순번', '반', '번호', '이름'
                // All other keys are treated as subjects.

                if (jsonData.length === 0) {
                    resolve([]);
                    return;
                }

                const firstRow = jsonData[0];
                const fixedKeys = ['순번', '반', '번호', '이름'];
                const subjectKeys = Object.keys(firstRow).filter(key => !fixedKeys.includes(key));

                const students: Student[] = jsonData.map((row) => {
                    const choices: string[] = [];

                    subjectKeys.forEach(subject => {
                        if (row[subject] === 'O' || row[subject] === 'o') {
                            choices.push(subject);
                        }
                    });

                    return {
                        id: `${row.반}-${row.번호}`,
                        name: row.이름,
                        classNum: row.반,
                        studentNum: row.번호,
                        choices: choices
                    };
                });

                resolve(students);
            } catch (error) {
                reject(error);
            }
        };

        reader.onerror = (error) => reject(error);
        reader.readAsBinaryString(file);
    });
};
