/**
 * This is a translation file for these scripts. See https://meta.wikimedia.org/wiki/TemplateScript#Translation
 * for instructions on using translation files.
 */

var pathoschild = pathoschild || {};
pathoschild.i18n = {
    templatescript: {
        defaultHeaderText: "テンプレートスクリプト", // the sidebar header text label for the default group
        regexEditor: "正規表現エディタ" // the default 'regex editor' script
    },
    regexeditor: {
        // main UI
        header: "正規表現エディタ",                         // the header text shown in the form
        instructions: '任意の数の正規表現を入力できます。検索パターンは"{code|text=検索パターン}"または"{code|text=/パターン/修飾子}"のように指定します。置換パターンには"{code|text=$1}"のように参照グループを含めることができます（{helplink|text=チュートリアル|title=JavaScript regex tutorial|url=https://www.regular-expressions.info/javascript.html}を参照してください）。',
        search: "検索",                                     // the search input label
        replace: "置換",                                    // the replace input label
        closeEditor: "正規表現エディタを終了する",          // tooltip shown for the close-editor icon

        // action buttons
        addPatterns: "パターンを追加する",                  // button text
        addPatternsTooltip: "検索・置換ボックスを追加する", // button tooltip
        removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
        apply: "適用する",                                  // button text
        applyTooltip: "上記のパターンを適用する",           // button tooltip
        undo: "最後の適用を取り消す",                       // button text
        undoTooltip: "最後の適用を取り消す",                // button tooltip
        save: "保存する",                                   // button text
        saveTooltip: "後で使うためにセッションを保存する",  // button tooltip
        load: "load",                                 // dropdown button text
        loadTooltip: "Load a saved session",          // dropdown button tooltip

        // session management
        nameSession: "セッション名を入力する",              // the prompt shown when saving the session
        overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
        loadSession: 'セッション"{name}"を開く',            // tooltip shown for a saved session, where {name} is replaced with the session name
        deleteSession: 'セッション"{name}"を削除する',      // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
        moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip shown for the reorder handle on a saved session, where {name} is replaced with the session name
        sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with numbers
    }
};
