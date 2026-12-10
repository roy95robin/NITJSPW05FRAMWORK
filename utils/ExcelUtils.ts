
// write the comman logic for reading the data from excel 

import xlsx from 'xlsx'

export class ExcelUtils {

    // filepath - where is the excel file present 
    // sheetname -- what is the name of sheet
// static keyword is used to access the properties of an class without creating an object 
    static getExcelData(filepath:string, sheetname:string){

        try {
            // readfile method is used to read the data from excel 
            // when it read the data from excel it will return the value in workbook formet 
            // workbook formet is nothing but excel formet having data and sheetname 
            const wb = xlsx.readFile(filepath)
            const sheet = wb.Sheets[sheetname]
            const data = xlsx.utils.sheet_to_json(sheet)
            return data
            
        } catch(error){
            console.log(error);
        }

    }

}
