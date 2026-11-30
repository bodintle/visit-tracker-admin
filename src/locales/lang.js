const common = {
    appName: 'Web Visit Tracker',
    appVersion: 'v1.0',
};

export const translations = {
    th: {
        ...common,

        // Sidebar
        menuMasterData: 'ข้อมูลตั้งต้น',
        menuWebsiteList: 'รายการเว็บไซต์',
        menuReports: 'รายงาน',
        menuVisitReport: 'สถิติการเข้าเว็บไซต์',

        // MainContent

        // WebsiteList
        masterDataWebsitesTable: 'ตารางรายชื่อเว็บไซต์',
        masterDataWebsitesTableColumnTitleWebsiteName: 'เว็บไซต์',
        masterDataWebsitesTableColumnTitleURL: 'URL หลัก',
        masterDataWebsitesTableColumnTitleDomain: 'Domain ที่อนุญาต',
        masterDataWebsitesTableColumnTitleTools: 'จัดการ',

        // WebsiteModal
        //masterDataWebsitesModalTitleAdd: '',

        // Button
        btnAdd: 'เพิ่มรายการ',
        btnDelete: 'ลบ',
        btnEdit: 'แก้ไข',
        btnSave: 'บันทึกข้อมูล',
        btnCancel: 'ยกเลิก',
        btnConfirmDelete: 'ลบข้อมูล',

        confirmDeleteTitle: 'ยืนยันการลบข้อมูล?',
        confirmDeleteDesc: 'คุณต้องการลบรายการเว็บไซต์นี้ใช่หรือไม่',

        // Messages
        msgSaveSuccess: 'บันทึกข้อมูลลงฐานข้อมูลสำเร็จ',
        msgSaveError: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล',
        msgDeleteSuccess: 'ลบรายการเรียบร้อยแล้ว',
        msgDeleteError: 'ไม่สามารถลบข้อมูลได้',
        msgLoadError: 'ไม่สามารถดึงข้อมูลจากฐานข้อมูลได้',
        msgCannotDeleteHasVisits: 'ไม่สามารถลบเว็บไซต์นี้ได้ เนื่องจากมีประวัติการเข้าชมอ้างอิงอยู่ในระบบ',

        // Modal
        modalAddTitle: 'เพิ่มรายการเว็บไซต์',
        modalEditTitle: 'แก้ไขข้อมูลเว็บไซต์',
        msgUpdateSuccess: 'อัปเดตข้อมูลสำเร็จ',
        msgUpdateError: 'เกิดข้อผิดพลาดในการอัปเดตข้อมูล',

        colWebsiteName: 'เว็บไซต์',
        msgRequiredWebsiteName: 'กรุณากรอกชื่อเว็บไซต์',
        placeholderWebsiteName: 'เช่น Corporate',

        colMainUrl: 'URL หลัก',
        msgRequiredMainUrl: 'กรุณากรอก URL หลัก',
        msgErrorMainUrl: 'รูปแบบ URL ไม่ถูกต้อง (ต้องขึ้นต้นด้วย http:// หรือ https://)',
        placeholderMainUrl: 'เช่น https://www.company.com',

        colAllowedDomains: 'Domain ที่อนุญาต (คั่นด้วยเครื่องหมายลูกน้ำ , )',
        msgRequiredAllowedDomains: 'กรุณากรอก Domain ที่อนุญาตอย่างน้อย 1 รายการ',
        placeholderAllowedDomains: 'เช่น domain1.com, domain2.com, domain3.com',

        btnScript: 'สคริปต์',
        btnCopy: 'คัดลอกโค้ด',
        btnCopied: 'คัดลอกแล้ว',
        modalScriptTitle: 'โค้ด Script สำหรับติดหน้าเว็บไซต์',
        scriptInstruction: 'นำโค้ดด้านล่างนี้ไปวางไว้ก่อนปิดแท็ก </body> ในหน้าเว็บ HTML ของคุณเพื่อเริ่มนับจำนวนผู้เข้าชม',
        msgCopySuccess: 'คัดลอกโค้ด Script เรียบร้อยแล้ว',
        scriptInstruction: 'นำโค้ดด้านล่างนี้ไปวางไว้ก่อนปิดแท็ก </body> ในหน้าเว็บ HTML ของคุณ',
        titleWebsiteId: 'รหัสเว็บไซต์ (Website ID):',

        // VisitsReport
        menuReport: 'รายงานสถิติผู้เข้าชมเว็บไซต์',
        filteredVisits: 'จำนวนการเข้าชม (ตามเงื่อนไขที่กรอง)',
        totalWebsites: 'เว็บไซต์ทั้งหมดในระบบ',

        titleMobile: 'Mobile',
        titleTabet: 'Tablet',
        titleDesktop: 'Desktop',

        colVisitedDate: 'วัน-เวลาที่เข้าชม',
        colVisitedWebsite: 'เว็บไซต์',
        colVisitedDomain: 'Domain',
        colIPAddress: 'IP Address',
        colDevice: 'อุปกรณ์ (Device)',
        colBrowser: 'เบราว์เซอร์ (Browser)',

        selectingWebsite: 'เลือกเว็บไซต์:',
        showAllWebsites: 'แสดงทุกเว็บไซต์',
        dateRange: 'ช่วงวันที่:',
        startDate: 'วันที่เริ่มต้น',
        endDate: 'วันที่สิ้นสุด',

        // Prefix, Suffix
        suffixVisits: 'ครั้ง',
        suffixWebsites: 'เว็บไซต์',
    }
};