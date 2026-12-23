/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "TemplateScript", // the sidebar header text label for the default group
        regexEditor: "Regex-Editor" // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "Regex-Editor",                         // the header text shown in the form
        instructions: 'Gib einen Regulären Ausdruck ein, der angewendet werden soll. Das Suchmuster kann eine einfache Folge sein wie "{code|text=Suchmuster}" oder ein Ausdruck "{code|text=/Muster/Modifikatoren}" und das Ersetzungsmuster kann Referenzgruppen enthalten wie "{code|text=$1}" (siehe {helplink|text=englisches Tutorial|title=JavaScript-Regex-Tutorial|url=https://www.regular-expressions.info/javascript.html}).',
        search: "Suchen",                               // the search input label
        replace: "Ersetzen",                            // the replace input label
        closeEditor: "Regex-Editor schließen",          // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "Weiteres Feld",                   // button text
        addPatternsTooltip: "Weiteres Feld für Such- und Ersetzungsmuster hinzufügen", // button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "Anwenden",                              // button text
        applyTooltip: "Obenstehende Muster anwenden",   // button tooltip
        undo: "Letzte Ersetzung zurücknehmen",          // button text
        undoTooltip: "Letzte Ersetzung rückgängig machen", // button tooltip
        save: "Speichern",                              // button text
        saveTooltip: "Diese Sitzung zur erneuten Verwendung speichern", // button tooltip
        load: "load",                                   // dropdown button text
        loadTooltip: "Load a saved session",            // dropdown button tooltip

        // session management
        nameSession: "Namen für diese Sitzung angeben", // the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: 'Sitzung "{name}" laden',          // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: 'Sitzung "{name}" löschen',      // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
