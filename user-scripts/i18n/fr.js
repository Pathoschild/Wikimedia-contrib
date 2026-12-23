/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "TemplateScript", // the sidebar header text label for the default group
        regexEditor: "éditeur regex" // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "éditeur regex",                         // the header text shown in the form
        instructions: "Entrez un nombre quelconque d'expressions régulières à exécuter. Le motif de recherche peut être « {code|text=texte simple} » ou un motif regex tel que « {code|text=/motif/modificateurs} », et le remplacement peut contenir des groupes de référence tel que « {code|text=$1} » (voir {helplink|text=un tutoriel (en anglais)|title=tutoriel de regex JavaScript|url=https://www.regular-expressions.info/javascript.html}).",
        search: "Recherche",                             // the search input label
        replace: "Remplacement",                         // the replace input label
        closeEditor: "Fermer l'éditeur de regex",        // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "ajouter des motifs",               // button text
        addPatternsTooltip: "Ajouter des motifs",        // button tooltip
        removePatternsTooltip: "Supprimer ces motifs", // button tooltip
        apply: "appliquer",                              // button text
        applyTooltip: "Effectuer les motifs ci-dessus",  // button tooltip
        undo: "annuler la dernière application",         // button text
        undoTooltip: "Annuler la dernière application",  // button tooltip
        save: "sauvegarder",                             // button text
        saveTooltip: "Enregistrer cette session pour une utilisation ultérieure", // button tooltip
        load: "charger",                                 // dropdown button text
        loadTooltip: "Charger une session enregistrée",  // dropdown button tooltip

        // session management
        nameSession: "Entrez un nom pour cette session", // the prompt shown when saving the session
        overwriteSession: 'Remplacer la session existante "{name}" ?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: 'Charger la session "{name}"',      // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: 'Supprimer la session "{name}"',  // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Déplacer la session "{name}" (glisser ou appuyer sur haut/bas)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Déplacée à la position {position} sur {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
