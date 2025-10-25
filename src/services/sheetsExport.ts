import { GoogleSpreadsheet } from 'google-spreadsheet';

const SPREADSHEET_ID = 'your_spreadsheet_id_here';
const CLIENT_EMAIL = 'your_service_account_email_here';
const PRIVATE_KEY = 'your_private_key_here'.replace(/\\n/g, '\n');

const doc = new GoogleSpreadsheet(SPREADSHEET_ID);

export const exportToSheets = async (data: any[]) => {
    try {
        await doc.useServiceAccountAuth({
            client_email: CLIENT_EMAIL,
            private_key: PRIVATE_KEY,
        });

        await doc.loadInfo(); // loads document properties and worksheets
        const sheet = doc.sheetsByIndex[0]; // get the first sheet

        // Clear existing rows
        await sheet.clear();

        // Add rows to the sheet
        await sheet.addRows(data);
        console.log('Data exported successfully to Google Sheets');
    } catch (error) {
        console.error('Error exporting data to Google Sheets:', error);
    }
};