/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "TemplateScript", // the sidebar header text label for the default group
        regexEditor: "Уређивач регуларних израза."  // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "Уређивач регуларних израза",   // the header text shown in the form
        instructions: "Унесите било који број регуларних израза за извршавање. Шема за претрагу може бити попут «{code|text=претрага узорка}», било као «{code|text=/шаблон/застава}», и заменски шаблон може садржавати референтне групе као што су «{code|text=$1}» (види {helplink|text=tutorial|title=Туторијал|url=https://www.regular-expressions.info/javascript.html}).",
        search: "Претражи",                           // the search input label
        replace: "Замени",                         // the replace input label
        closeEditor: "Затвори уређивач",           // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "Додај шаблоне",            // button text
        addPatternsTooltip: "Додај поље за претрагу и замену", // button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "Примени",                        // button text
        applyTooltip: "Изведите горње шаблоне",  // button tooltip
        undo: "Поништи претходну измену",        // button text
        undoTooltip: "Поништи претходну измену", // button tooltip
        save: "Сачувај",                         // button text
        saveTooltip: "Сачувај ову сесију за касније коришћење", // button tooltip
        load: "load",                            // dropdown button text
        loadTooltip: "Load a saved session",     // dropdown button tooltip

        // session management
        nameSession: "Унеси име за ову сесију",  // the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: "Учитај сесију «{name}»",   // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: "Уклони сесију «{name}»", // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
