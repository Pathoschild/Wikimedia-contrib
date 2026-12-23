/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "TemplateScript", // the sidebar header text label for the default group
        regexEditor: "Editor de regex" // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "Editor de expressões regulares (regex)",        // the header text shown in the form
        instructions: 'Insira qualquer número de expressõres regulares a serem executadas. O padrão de busca pode ser como "{code|text=padrão de busca}" ou "{code|text=/padrão/modificadores}", e o padrão de substituição pode conter grupos de referência como "{code|text=$1}" (ver {helplink|text=um tutorial|title=Tutorial sobre expressões regulares em JavaScript|url=https://www.regular-expressions.info/javascript.html}).',
        search: "Localizar",                                     // the search input label
        replace: "Substituir",                                   // the replace input label
        closeEditor: "Fechar o editor de expressões regulares",  // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "incluir padrões",                          // button text
        addPatternsTooltip: "Incluir caixas de localizar e substituir", // button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "aplicar",                                        // button text
        applyTooltip: "Executar os padrões acima",               // button tooltip
        undo: "desfazer a última aplicação",                     // button text
        undoTooltip: "Desfazer a última aplicação",              // button tooltip
        save: "salvar",                                          // button text
        saveTooltip: "Salvar esta sessão para uso posterior",    // button tooltip
        load: "load",                                            // dropdown button text
        loadTooltip: "Load a saved session",                     // dropdown button tooltip

        // session management
        nameSession: "Forneça um nome para esta sessão", // the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: 'Carregar a sessão "{name}"',       // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: 'Apagar a sessão "{name}"',       // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}"    // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
