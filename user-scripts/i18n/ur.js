/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "سانچہ سکرپٹ", // the sidebar header text label for the default group
        regexEditor: "ریجیکس خانہ ترمیم" // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "ریجیکس خانہ ترمیم", // the header text shown in the form
        instructions: 'تنفیذ کے لیے ریگیولر ایکسپریشنز درج کریں۔ تلاش کا پیٹرن اس طرح ہوگا "{code|text=search pattern}" یا "{code|text=/pattern/modifiers}"، اور تبدیلی پیٹرن میں ریفرینس گروپس بھی شامل کیے جا سکتے ہیں مثلاً "{code|text=$1}" ({helplink|text=tutorial|title=JavaScript regex یہ ٹیوٹوریل|url=https://www.regular-expressions.info/javascript.html} ملاحظہ فرمائیں)۔',
        search: "تلاش",       // the search input label
        replace: "تبدیلی",     // the replace input label
        closeEditor: "ریجیکس خانہ ترمیم بند کریں",        // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "پیٹرنز شامل کریں",                  // button text
        addPatternsTooltip: "خانہ ہائے تلاش و تبدیلی شامل کریں", // button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "اطلاق",                               // button text
        applyTooltip: "درج بالا پیٹرنز کو نافذ کریں",   // button tooltip
        undo: "آخری تنفیذ کا استرجع کریں",                  // button text
        undoTooltip: "آخری تنفیذ کا استرجع کریں",           // button tooltip
        save: "محفوظ کریں",                                 // button text
        saveTooltip: "آئندہ استعمال کے لیے اس نشست کو محفوظ کریں", // button tooltip
        load: "load",                                 // dropdown button text
        loadTooltip: "Load a saved session",          // dropdown button tooltip

        // session management
        nameSession: "اس نشست کا نام درج کریں", // the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: '"{name}" نشست لوڈ کریں',         // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: '"{name}" نشست حذف کریں',     // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
