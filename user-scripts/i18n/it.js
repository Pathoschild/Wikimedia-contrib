/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */
var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "TemplateScript", // the sidebar header text label for the default group
        regexEditor: "Editor Regex" // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "Editor Regex",                                 // the header text shown in the form
        instructions: 'Inserisci qualsiasi numero di espressioni regolari da eseguire. Il modello può essere ad esempio "{code|text=modello di cerca}" o "{code|text=/pattern/modifiers}", e il modello sostituito può contenere riferimenti a gruppi, ad esempio "{code|text=$1}" (vedi il {helplink|text=tutorial|title=JavaScript regex tutorial|url=https://www.regular-expressions.info/javascript.html}).',
        search: "Cerca",                                        // the search input label
        replace: "Sostituisci",                                 // the replace input label
        closeEditor: "Chiudi l'editor di regex",                // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "aggiungi modello",                        // button text
        addPatternsTooltip: "Aggiungi caselle cerca & sostituisci", // button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "applica",                                       // button text
        applyTooltip: "Esegui il modello",                      // button tooltip
        undo: "annulla l'ultimo applica",                       // button text
        undoTooltip: "Annulla l'ultimo applica",                // button tooltip
        save: "salva",                                          // button text
        saveTooltip: "Salva questa sessione per utilizzarla più tardi", // button tooltip
        load: "load",                                           // dropdown button text
        loadTooltip: "Load a saved session",                    // dropdown button tooltip

        // session management
        nameSession: "Inserisci un nome per questa sessione", // the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: 'Carica la sessione "{name}"',           // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: 'Elimina la sessione "{name}"',        // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
