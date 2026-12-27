import * as XLSX from 'xlsx';
import * as fs from 'node:fs';

export class ExcelHelper {

    static readExcel(
        filePath: string,
        sheetName?: string
    ): Record<string, string>[] {

        const fileBuffer = fs.readFileSync(filePath);

        const workbook = XLSX.read(fileBuffer, {
            type: 'buffer'
        });

        const sheet = workbook.Sheets[
            sheetName || workbook.SheetNames[0]
        ];

        return XLSX.utils.sheet_to_json<Record<string, string>>(sheet);
    }
}