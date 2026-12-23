/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "แม่แบบสคริปต์",     // the sidebar header text label for the default group
        regexEditor: "แก้ไขด้วย RegEx"         // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "เครื่องมือแก้ไขด้วย RegEx",               	// the header text shown in the form
        instructions: 'ใช้นิพจน์ปรกติในการประมวลผล หรือค้นหารูปแบบของข้อความเช่น "{code|text=รูปแบบค้นหา}" หรือ "{code|text=/<รูปแบบ RegEx>/<modifiers>}" และสามารถใช้งานการอ้างอิงไปยังกลุ่มโดยใช้ "{code|text=$1}" (ดูที่{helplink|text=การใช้งาน|title=การใช้งาน RegEx ในจาวาสคริปต์|url=https://www.regular-expressions.info/javascript.html})',
        search: "ค้นหา",                              	// the search input label
        replace: "แทนที่ด้วย",                       	// the replace input label
        closeEditor: "ปิดหน้าเครื่องมือนี้",                	// tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "เพิ่มรูปแบบ",                     	// button text
        addPatternsTooltip: "เพิ่มช่องสำหรับค้นหาและแทนที่",	// button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "ใช้งาน",                              	// button text
        applyTooltip: "เริ่มการทำงานของรูปแบบด้านบน",     	// button tooltip
        undo: "ย้อน",                                	// button text
        undoTooltip: "ย้อนกลับการใช้งานก่อนหน้า",         	// button tooltip
        save: "บันทึก",                               	// button text
        saveTooltip: "บันทึกไว้สำหรับการใช้ในครั้งถัดไป",     	// button tooltip
        load: "load",                             	// dropdown button text
        loadTooltip: "Load a saved session",      	// dropdown button tooltip

        // session management
        nameSession: "ตั้งชื่อสำหรับการตั้งค่านี้",           	// the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: 'โหลด "{name}"',                	// tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: 'ลบ "{name}"',                	// tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }


};
