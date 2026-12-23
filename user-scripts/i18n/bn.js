/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "টেমপ্লেট স্ক্রিপ্ট", // the sidebar header text label for the default group
        regexEditor: "Regex সম্পাদক" // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "Regex সম্পাদক", // the header text shown in the form
        instructions: 'কার্যকর করার জন্য রেগুলার এক্সপ্রেশনের যে কোন একটি নম্বর লিখুন। অনুসন্ধান প্যাটার্ন দেখতে "{code|text=অনুসন্ধান প্যাটার্ন}" বা "{code|text=/pattern/modifiers}"-এর মত হতে পারে, এবং প্রতিস্থাপন প্যাটার্নে তথ্যসূত্রের গ্রুপ থাকতে পারে যেমন "{code|text=$1}" ({helplink|text=নির্দেশিকা|title=জাভাস্ক্রিপ্ট regex টিউটোরিয়াল|url=https://www.regular-expressions.info/javascript.html} দেখুন)।',
        search: "অনুসন্ধান",       // the search input label
        replace: "প্রতিস্থাপন",     // the replace input label
        closeEditor: "Regex সম্পাদক বন্ধ করুন",        // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "প্যাটার্ন যোগ",                  // button text
        addPatternsTooltip: "অনুসন্ধান ও প্রতিস্থাপন বাক্স যোগ করুন", // button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "প্রয়োগ করুন",                               // button text
        applyTooltip: "উপরের প্যাটার্ন সঞ্চালন করুন",   // button tooltip
        undo: "সর্বশেষ প্রয়োগ বাতিল করুন",                  // button text
        undoTooltip: "সর্বশেষ প্রয়োগ বাতিল করবে",           // button tooltip
        save: "সংরক্ষণ",                                 // button text
        saveTooltip: "পরে ব্যবহার করার জন্য এই সেশন সংরক্ষণ করুন", // button tooltip
        load: "load",                                 // dropdown button text
        loadTooltip: "Load a saved session",          // dropdown button tooltip

        // session management
        nameSession: "এই সেশনের জন্য একটি নাম লিখুন", // the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: 'সেশন "{name}" লোড করুন',         // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: 'সেশন "{name}" অপসারণ করুন',     // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
